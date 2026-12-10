begin;

alter table public.portfolio_enquiries
  add column next_action text,
  add column due_on date,
  add column first_replied_at timestamptz,
  add constraint portfolio_enquiry_schedule check (
    (next_action is null and due_on is null) or
    (next_action is not null and length(trim(next_action)) between 1 and 200 and due_on is not null
     and status in ('new','read','contacted','qualified'))
  );
create index portfolio_enquiry_due_idx on public.portfolio_enquiries(due_on, created_at desc, id desc) where due_on is not null;

create table public.portfolio_enquiry_events (
  id bigint generated always as identity primary key,
  enquiry_id uuid not null references public.portfolio_enquiries(id) on delete cascade,
  request_id uuid not null default gen_random_uuid(),
  recorded_at timestamptz,
  command jsonb not null,
  changes jsonb not null,
  unique(enquiry_id, request_id)
);
create index portfolio_enquiry_history_idx on public.portfolio_enquiry_events(enquiry_id, id desc);
alter table public.portfolio_enquiry_events enable row level security;
revoke all on public.portfolio_enquiry_events from public, anon, authenticated;
grant select, insert on public.portfolio_enquiry_events to service_role;
grant usage on sequence public.portfolio_enquiry_events_id_seq to service_role;

-- The original note has no reliable authored-at time. Keep the text and its provenance.
insert into public.portfolio_enquiry_events(enquiry_id, command, changes)
select id, '{"kind":"legacy"}', jsonb_build_object('legacy_note',notes)
from public.portfolio_enquiries where nullif(trim(notes),'') is not null;

-- Older admin clients still PATCH status and notes. Retain those edits in the timeline.
create function public.portfolio_track_legacy_enquiry() returns trigger
language plpgsql set search_path = '' as $$
declare changes jsonb := '{}';
begin
  if current_setting('portfolio.enquiry_workflow',true) = 'handled' then return new; end if;
  if new.status is distinct from old.status then
    changes := jsonb_build_object('status_from',old.status,'status_to',new.status);
    if new.status in ('won','lost','spam') and old.due_on is not null then
      changes := changes || jsonb_build_object('cleared_action',old.next_action,'previous_due',old.due_on);
      new.due_on := null;
      new.next_action := null;
    end if;
  end if;
  if new.notes is distinct from old.notes then
    changes := changes || jsonb_build_object('edited_note',new.notes);
  end if;
  if changes <> '{}' then
    new.updated_at := greatest(new.updated_at,clock_timestamp(),old.updated_at+interval '1 microsecond');
    insert into public.portfolio_enquiry_events(enquiry_id,recorded_at,command,changes)
    values (new.id,clock_timestamp(),'{"kind":"legacy_edit"}',changes);
  end if;
  return new;
end $$;
create trigger portfolio_legacy_enquiry before update of status, notes on public.portfolio_enquiries
for each row execute function public.portfolio_track_legacy_enquiry();

create function public.portfolio_apply_enquiry_action(
  p_id uuid, p_request uuid, p_expected timestamptz, p_action jsonb
) returns public.portfolio_enquiries
language plpgsql set search_path = '' as $$
declare
  r public.portfolio_enquiries;
  previous jsonb;
  changes jsonb := '{}';
  kind text := p_action->>'kind';
  sent timestamptz;
  at_time timestamptz;
  new_status text := p_action->>'status';
  note text := nullif(btrim(p_action->>'note'),'');
  action_text text := nullif(btrim(p_action->>'action'),'');
  new_due date;
begin
  select * into strict r from public.portfolio_enquiries where id=p_id for update;
  select command into previous from public.portfolio_enquiry_events where enquiry_id=p_id and request_id=p_request;
  if found then
    if previous is distinct from p_action then raise sqlstate 'PT409' using message='Request already used for another change.'; end if;
    return r;
  end if;
  if p_expected is distinct from r.updated_at then raise sqlstate 'PT409' using message='This enquiry changed. Reload it before saving.'; end if;
  at_time := greatest(clock_timestamp(),r.updated_at+interval '1 microsecond');
  if kind='reply' then
    if coalesce(p_action->>'channel','') not in ('Email','WhatsApp','Phone','Other') then raise sqlstate 'PT400' using message='Choose a reply channel.'; end if;
    sent := coalesce((p_action->>'sent_at')::timestamptz,at_time);
    if sent < r.created_at or sent > at_time then raise sqlstate 'PT400' using message='The reply time must be between receipt and now.'; end if;
    changes := jsonb_build_object('channel',p_action->>'channel','sent_at',sent);
    r.first_replied_at := least(r.first_replied_at,sent);
    if r.status in ('new','read') then new_status := 'contacted'; else new_status := null; end if;
  elsif kind='schedule' then
    new_due := (p_action->>'due_on')::date;
    if action_text is null or length(action_text)>200 or new_due is null or r.status in ('lost','won','spam') then raise sqlstate 'PT400' using message='Choose an action and date for an open enquiry.'; end if;
    if (action_text,new_due) is distinct from (r.next_action,r.due_on) then
      changes := jsonb_strip_nulls(jsonb_build_object('next_action',action_text,'due_on',new_due,'previous_action',r.next_action,'previous_due',r.due_on));
      r.next_action := action_text; r.due_on := new_due;
    end if;
  elsif kind='complete' then
    if r.due_on is null then raise sqlstate 'PT400' using message='No follow-up is scheduled.'; end if;
    changes := jsonb_build_object('completed_action',r.next_action,'previous_due',r.due_on);
    r.next_action := null; r.due_on := null;
  elsif kind='update' then
    if coalesce(new_status,'') not in ('new','read','contacted','qualified','won','lost','spam') then raise sqlstate 'PT400' using message='Invalid status.'; end if;
    if length(note)>2000 then raise sqlstate 'PT400' using message='Note is too long.'; end if;
    if note is not null then r.notes := note; changes := jsonb_build_object('note',note); end if;
  else raise sqlstate 'PT400' using message='Unknown action.';
  end if;
  if kind in ('reply','update') and new_status is not null and new_status<>r.status then
    changes := changes || jsonb_build_object('status_from',r.status,'status_to',new_status);
    r.status := new_status;
    if new_status in ('won','lost','spam') and r.due_on is not null then
      changes := changes || jsonb_build_object('cleared_action',r.next_action,'previous_due',r.due_on);
      r.next_action := null; r.due_on := null;
    end if;
  end if;
  if changes='{}' then raise sqlstate 'PT400' using message='Make a change before saving.'; end if;
  perform set_config('portfolio.enquiry_workflow','handled',true);
  update public.portfolio_enquiries set status=r.status, notes=r.notes, first_replied_at=r.first_replied_at,
    due_on=r.due_on,next_action=r.next_action,updated_at=at_time where id=p_id returning * into r;
  perform set_config('portfolio.enquiry_workflow','',true);
  insert into public.portfolio_enquiry_events(enquiry_id,request_id,recorded_at,command,changes)
  values(p_id,p_request,at_time,p_action,changes);
  return r;
end $$;
revoke all on function public.portfolio_apply_enquiry_action(uuid,uuid,timestamptz,jsonb) from public,anon,authenticated;
grant execute on function public.portfolio_apply_enquiry_action(uuid,uuid,timestamptz,jsonb) to service_role;
notify pgrst, 'reload schema';
commit;
