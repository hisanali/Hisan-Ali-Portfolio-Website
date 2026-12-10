-- Use a migrated disposable database. Normal runs roll back all fixtures.
\set ON_ERROR_STOP on
begin;
insert into public.portfolio_enquiries(id,created_at,status,details)
select gen_random_uuid(),'2020-04-25 12:00Z','new',jsonb_build_object('name','Studio '||n)
from generate_series(1,510) n;

insert into public.portfolio_enquiries(id,created_at,status,details)
select md5(name)::uuid,received::timestamptz,status,jsonb_build_object('name',name) from (values
  ('Replies A','2020-04-21 20:00Z','contacted'),
  ('Replies B','2020-04-28 19:59:59Z','qualified'),
  ('Legacy won','2020-04-25 12:00Z','won'),
  ('Reopened','2020-04-25 12:00Z','read'),
  ('Older win','2020-04-21 19:59:59Z','won'),
  ('Later receipt','2020-04-28 20:00Z','new'),
  ('Legacy lost','2020-04-25 12:00Z','lost'),
  ('Spam receipt','2020-04-25 12:00Z','spam'),
  ('Website QA — test','2020-04-25 12:00Z','new')
) f(name,received,status);

update public.portfolio_enquiries set next_action='Call',due_on=(now() at time zone 'Asia/Muscat')::date where details->>'name'='Reopened';
update public.portfolio_enquiries set first_replied_at=created_at+interval '10 minutes' where details->>'name'='Replies A';
update public.portfolio_enquiries set first_replied_at=created_at+interval '50 minutes' where details->>'name'='Replies B';
insert into public.portfolio_enquiry_events(enquiry_id,recorded_at,command,changes)
select md5(name)::uuid,stamp::timestamptz,jsonb_build_object('kind',kind),changes::jsonb from (values
  ('Replies A','2020-04-21 21:00Z','reply','{"sent_at":"2020-04-21T20:30:00Z"}'),
  ('Replies A','2020-04-22 01:00Z','reply','{"sent_at":"2020-04-21T20:10:00Z"}'),
  ('Replies B','2020-04-28 23:00Z','reply','{"sent_at":"2020-04-28T20:49:59Z"}'),
  ('Older win','2020-04-22 08:00Z','update','{"status_to":"lost"}'),
  ('Older win','2020-04-28 19:59:59Z','update','{"status_to":"won"}'),
  ('Reopened','2020-04-22 12:00Z','update','{"status_to":"won"}'),
  ('Reopened','2020-04-23 13:00Z','update','{"status_to":"read"}'),
  ('Legacy lost','2020-04-21 20:00Z','legacy_edit','{"status_to":"lost"}'),
  ('Legacy lost','2020-04-28 20:00Z','update','{"status_to":"won"}'),
  ('Spam receipt','2020-04-25 12:00Z','update','{"status_to":"lost"}')
) f(name,stamp,kind,changes);

do $$
declare
  summary jsonb := public.portfolio_report_overview('2020-04-22','2020-04-28');
  outcome text;
begin
  if summary <> '{"unanswered":512,"due":1,"won":1,"lost":1,"submitted":515,"replied":2,
    "medianSeconds":1800,"daily":{"2020-04-22":1,"2020-04-25":513,"2020-04-28":1}}'::jsonb then
    raise exception 'Incorrect overview %',summary;
  end if;
  if (summary->>'submitted')::int <> (select count(*) from public.portfolio_content_eligible('2020-04-22','2020-04-28')) then raise exception 'Inbox mismatch';end if;
  foreach outcome in array array['won','lost'] loop
    if (summary->>outcome)::int <> (select count(*) from public.portfolio_outcome_inbox('2020-04-22','2020-04-28',outcome)) then raise exception 'Outcome mismatch'; end if;
  end loop;
  insert into public.portfolio_activity(id,received_at,event_name,page,label,target,area,device)
    select gen_random_uuid(),'2020-04-25 12:00Z','lead_whatsapp','/contact/','Contact','','content','mobile' from generate_series(1,24);
  if public.portfolio_report_overview('2020-04-22','2020-04-28') <> summary then raise exception 'Clicks altered receipt metrics';end if;
  if public.portfolio_report_overview('2019-01-01','2019-01-07')->'medianSeconds' <> 'null'::jsonb then raise exception 'Unknown reply duration should be null';end if;
  if has_function_privilege('anon','public.portfolio_report_overview(date,date)','execute')
    or has_function_privilege('authenticated','public.portfolio_outcome_inbox(date,date,text)','execute') then raise exception 'Private reports are exposed';end if;
end;
$$;
rollback;
