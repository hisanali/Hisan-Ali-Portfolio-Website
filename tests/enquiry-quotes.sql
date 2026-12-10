-- Transactional smoke test. Only the receipt created here is edited.
begin;
set local role service_role;
do $$
declare
  r public.portfolio_enquiries;
  original timestamptz;
  request_id uuid := gen_random_uuid();
  sent date := (now() at time zone 'Asia/Muscat')::date - 2;
  quote jsonb := jsonb_build_object('kind','quote','currency','OMR','amount','0.125','sent_on',sent);
  invalid jsonb;
begin
  if has_function_privilege('anon','public.portfolio_record_enquiry_quote(uuid,uuid,timestamptz,jsonb)','execute')
     or has_function_privilege('authenticated','public.portfolio_record_enquiry_quote(uuid,uuid,timestamptz,jsonb)','execute')
     then raise exception 'Quote function exposed'; end if;
  insert into public.portfolio_enquiries(id,status,details,due_on,next_action)
    values(gen_random_uuid(),'read','{"name":"Website QA - quote","message":"QA TEST ONLY"}',sent+5,'Call studio') returning * into r;
  original := r.updated_at;
  select * into r from public.portfolio_record_enquiry_quote(r.id,request_id,original,quote);
  select * into r from public.portfolio_record_enquiry_quote(r.id,request_id,original,quote);
  if r.status <> 'contacted' or r.first_replied_at is not null or (r.quote_amount,r.quote_currency,r.quote_sent_on,r.next_action,r.due_on) is distinct from (0.125,'OMR'::text,sent,'Call studio'::text,sent+5)
    or (select count(*) from public.portfolio_enquiry_events e where e.enquiry_id=r.id)<>1 then raise exception 'Retry or preserved action failed'; end if;
  begin
    perform public.portfolio_record_enquiry_quote(r.id,gen_random_uuid(),original,quote);
    raise exception 'Stale quote accepted';
  exception when sqlstate 'PT409' then null; end;
  begin
    perform public.portfolio_record_enquiry_quote(r.id,request_id,r.updated_at,quote||'{"amount":"1"}');
    raise exception 'Request ID reused with changed data';
  exception when sqlstate 'PT409' then null; end;
  foreach invalid in array array['{}'::jsonb,'{"amount":"0"}','{"amount":"1234567890"}','{"currency":"AED"}',
    '{"currency":"ZZZ"}','{"sent_on":"2020-02-30"}',jsonb_build_object('sent_on',sent+3),jsonb_build_object('followup_on',sent-1)] loop
    begin
      perform public.portfolio_record_enquiry_quote(r.id,gen_random_uuid(),r.updated_at,quote||invalid);
      raise exception 'Invalid or unchanged quote accepted';
    exception when sqlstate 'PT400' then null; end;
  end loop;
  select * into r from public.portfolio_record_enquiry_quote(r.id,gen_random_uuid(),r.updated_at,
    quote||jsonb_build_object('currency','AED','amount','350.50','followup_on',sent+8));
  if (r.quote_amount,r.quote_currency,r.due_on,r.next_action) is distinct from (350.50,'AED'::text,sent+8,'Follow up on quote'::text)
    or (select count(*) from public.portfolio_enquiry_events e where e.enquiry_id=r.id and changes?'quote_amount')<>2
    then raise exception 'Updated quote or history lost'; end if;
  select * into r from public.portfolio_apply_enquiry_action(r.id,gen_random_uuid(),r.updated_at,'{"kind":"update","status":"won","note":""}');
  if r.due_on is not null or r.status<>'won' or r.quote_amount<>350.5 then raise exception 'Closure failed'; end if;
  begin
    perform public.portfolio_record_enquiry_quote(r.id,gen_random_uuid(),r.updated_at,quote);
    raise exception 'Closed enquiry accepted a quote';
  exception when sqlstate 'PT400' then null; end;
end $$;
rollback;
