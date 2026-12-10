begin;

alter table public.portfolio_enquiries
  add column quote_amount numeric(12,3),
  add column quote_currency text,
  add column quote_sent_on date,
  add constraint portfolio_enquiry_quote_complete check (
    num_nonnulls(quote_amount, quote_currency, quote_sent_on) = 0 or
    (num_nonnulls(quote_amount, quote_currency, quote_sent_on) = 3
     and quote_amount > 0 and quote_amount <= 999999999.999
     and (quote_currency in ('OMR','BHD','KWD') or
          (quote_currency in ('AED','SAR','QAR','USD','EUR','GBP','INR') and quote_amount = round(quote_amount,2))))
  );

create index portfolio_enquiry_pending_quote_idx on public.portfolio_enquiries(quote_sent_on, created_at, id)
  where quote_sent_on is not null and status in ('new','read','contacted','qualified');

create function public.portfolio_record_enquiry_quote(
  p_id uuid, p_request uuid, p_expected timestamptz, p_action jsonb
) returns public.portfolio_enquiries
language plpgsql set search_path = '' as $$
declare
  r public.portfolio_enquiries;
  previous jsonb;
  changes jsonb := '{}';
  amount numeric;
  currency text := p_action->>'currency';
  sent date;
  followup date;
  at_time timestamptz;
begin
  select * into strict r from public.portfolio_enquiries where id=p_id for update;
  select command into previous from public.portfolio_enquiry_events where enquiry_id=p_id and request_id=p_request;
  if found then
    if previous is distinct from p_action then raise sqlstate 'PT409' using message='Request already used for another change.'; end if;
    return r;
  end if;
  if p_expected is distinct from r.updated_at then raise sqlstate 'PT409' using message='This enquiry changed. Reload it before saving.'; end if;
  if r.status not in ('new','read','contacted','qualified') then raise sqlstate 'PT400' using message='Reopen the enquiry before editing its quote.'; end if;
  if p_action->>'kind' is distinct from 'quote' or coalesce(currency,'') not in ('OMR','BHD','KWD','AED','SAR','QAR','USD','EUR','GBP','INR')
    or coalesce(p_action->>'amount','') !~ '^[0-9]{1,9}([.][0-9]{1,3})?$' then
    raise sqlstate 'PT400' using message='Enter a valid quote amount and currency.';
  end if;
  amount := (p_action->>'amount')::numeric;
  if amount <= 0 or (currency not in ('OMR','BHD','KWD') and scale(amount)>2) then
    raise sqlstate 'PT400' using message='Check the amount and decimal places for this currency.';
  end if;
  begin
    sent := (p_action->>'sent_on')::date;
    followup := (p_action->>'followup_on')::date;
  exception when datetime_field_overflow or invalid_datetime_format then
    raise sqlstate 'PT400' using message='Enter a valid calendar date.';
  end;
  if sent is null or to_char(sent,'YYYY-MM-DD') <> p_action->>'sent_on' or sent > (now() at time zone 'Asia/Muscat')::date
     or (followup is not null and (to_char(followup,'YYYY-MM-DD') <> p_action->>'followup_on' or followup < sent)) then
    raise sqlstate 'PT400' using message='Check the sent date and follow-up date.';
  end if;
  if (amount,currency,sent) is distinct from (r.quote_amount,r.quote_currency,r.quote_sent_on) then
    changes := jsonb_build_object('quote_amount',amount,'quote_currency',currency,'quote_sent_on',sent);
  end if;
  if followup is not null and (followup,'Follow up on quote') is distinct from (r.due_on,r.next_action) then
    changes := changes || jsonb_strip_nulls(jsonb_build_object('next_action','Follow up on quote','due_on',followup,
      'previous_action',r.next_action,'previous_due',r.due_on));
    r.next_action := 'Follow up on quote';
    r.due_on := followup;
  end if;
  if changes='{}' then raise sqlstate 'PT400' using message='Make a change before saving.'; end if;
  if r.status in ('new','read') then
    changes := changes || jsonb_build_object('status_from',r.status,'status_to','contacted');
    r.status := 'contacted';
  end if;
  at_time := greatest(clock_timestamp(),r.updated_at+interval '1 microsecond');
  perform set_config('portfolio.enquiry_workflow','handled',true);
  update public.portfolio_enquiries set status=r.status,quote_amount=amount, quote_currency=currency, quote_sent_on=sent,
    due_on=r.due_on,next_action=r.next_action,updated_at=at_time where id=p_id returning * into r;
  perform set_config('portfolio.enquiry_workflow','',true);
  insert into public.portfolio_enquiry_events(enquiry_id,request_id,recorded_at,command,changes)
    values(p_id,p_request,at_time,p_action,changes);
  return r;
end $$;

revoke all on function public.portfolio_record_enquiry_quote(uuid,uuid,timestamptz,jsonb) from public,anon,authenticated;
grant execute on function public.portfolio_record_enquiry_quote(uuid,uuid,timestamptz,jsonb) to service_role;
notify pgrst, 'reload schema';
commit;
