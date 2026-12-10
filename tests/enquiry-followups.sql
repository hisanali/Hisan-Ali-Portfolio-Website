-- Run with psql -v ON_ERROR_STOP=1 against a local migrated test database.
begin;
do $$
declare
  receipt public.portfolio_enquiries;
  initial_version timestamptz;
  reply_request uuid := gen_random_uuid();
  reply jsonb := '{"kind":"reply","channel":"Email","sent_at":null}';
  event_count int;
begin
  if has_table_privilege('anon','public.portfolio_enquiry_events','select')
    or has_table_privilege('authenticated','public.portfolio_enquiry_events','select')
    or has_function_privilege('anon','public.portfolio_apply_enquiry_action(uuid,uuid,timestamptz,jsonb)','execute')
    or has_function_privilege('authenticated','public.portfolio_apply_enquiry_action(uuid,uuid,timestamptz,jsonb)','execute')
  then raise exception 'Private enquiry activity is exposed'; end if;

  insert into public.portfolio_enquiries(id,details,status) values
    (gen_random_uuid(),'{"name":"Sample","message":"Sample brief"}','read') returning * into receipt;
  initial_version := receipt.updated_at;
  select * into receipt from public.portfolio_apply_enquiry_action(receipt.id,reply_request,initial_version,reply);
  select * into receipt from public.portfolio_apply_enquiry_action(receipt.id,reply_request,initial_version,reply);
  select count(*) into event_count from public.portfolio_enquiry_events where enquiry_id=receipt.id;
  if receipt.first_replied_at is null or receipt.status <> 'contacted' or event_count <> 1
    then raise exception 'Reply retry was not idempotent'; end if;
  begin
    perform public.portfolio_apply_enquiry_action(receipt.id,gen_random_uuid(),initial_version,
      '{"kind":"update","status":"read","note":"Stale note"}');
    raise exception 'Stale version was accepted';
  exception when sqlstate 'PT409' then null; end;

  select * into receipt from public.portfolio_apply_enquiry_action(receipt.id,gen_random_uuid(),receipt.updated_at,
    '{"kind":"schedule","action":"Call studio","due_on":"2027-01-02"}');
  select * into receipt from public.portfolio_apply_enquiry_action(receipt.id,gen_random_uuid(),receipt.updated_at,
    '{"kind":"update","status":"qualified","note":"First note"}');
  update public.portfolio_enquiries set notes='Later note',status='won' where id=receipt.id returning * into receipt;
  if receipt.due_on is not null or receipt.next_action is not null then raise exception 'Closed action still scheduled'; end if;
  if not exists(select 1 from public.portfolio_enquiry_events where enquiry_id=receipt.id and changes->>'note'='First note')
    or not exists(select 1 from public.portfolio_enquiry_events where enquiry_id=receipt.id and changes->>'edited_note'='Later note'
      and changes->>'status_to'='won' and changes->>'cleared_action'='Call studio')
    then raise exception 'Legacy editing dropped a note or closure'; end if;
end $$;
rollback;
