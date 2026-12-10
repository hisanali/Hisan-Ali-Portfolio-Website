-- Run against a migrated, disposable database. The fixtures roll back after verification.
\set ON_ERROR_STOP on
begin;

insert into public.portfolio_enquiries (id,created_at,details)
select gen_random_uuid(),'2020-04-25 12:00Z',
       jsonb_build_object('name','Studio '||n,'source_path','/templates/kinetic-press/','message','Custom brief')
from generate_series(1,531) as n;

insert into public.portfolio_enquiries (id,created_at,status,details)
select gen_random_uuid(),stamp::timestamptz,status,details::jsonb from (values
  ('2020-04-21 20:00Z','won','{"source_path":"/templates/kinetic-press/","source_page":"/services/","name":"First studio"}'),
  ('2020-04-28 19:59:59.999Z','lost','{"source_page":"/templates/kinetic-press/demo","name":"Last studio"}'),
  ('2020-04-25 12:00Z','new','{"source_page":"/services/","message":"Kinetic Press"}'),
  ('2020-04-25 12:00Z','new','{"message":"Kinetic Press"}'),
  ('2020-04-25 12:00Z','new','{"source_page":"/retired/"}'),
  ('2020-04-25 12:00Z','new','{"source_page":"/ar/qatar/"}'),
  ('2020-04-25 12:00Z','new','{"source_page":"/gcc/qatar/"}'),
  ('2020-04-25 12:00Z','spam','{"source_page":"/templates/kinetic-press/"}'),
  ('2020-04-25 12:00Z','new','{"name":"Website QA — fixture"}'),
  ('2020-04-25 12:00Z','new','{"message":"QA TEST ONLY example"}'),
  ('2020-04-21 19:59:59.999Z','new','{}'),
  ('2020-04-28 20:00Z','new','{}')
) as fixture(stamp,status,details);

do $$
declare
  catalogue constant jsonb := '{"/templates/kinetic-press/":"/templates/kinetic-press/",
    "/templates/kinetic-press/demo/":"/templates/kinetic-press/","/ar/qatar/":"/ar/qatar/",
    "/gcc/qatar/":"/gcc/qatar/","/services/":"/services/"}';
  counts jsonb;
  bucket record;
  matched integer;
begin
  counts := public.portfolio_content_counts('2020-04-22','2020-04-28',catalogue);
  if counts <> '{"/templates/kinetic-press/":533,"/services/":1,"unassigned":2,"/ar/qatar/":1,"/gcc/qatar/":1}'::jsonb then
    raise exception 'Incorrect content attribution: %',counts;
  end if;
  for bucket in select * from jsonb_each_text(counts) loop
    select count(*) into matched from public.portfolio_content_inbox('2020-04-22','2020-04-28',catalogue,bucket.key);
    if matched <> bucket.value::integer then raise exception 'Drilldown mismatch for %',bucket.key; end if;
  end loop;
  if has_function_privilege('anon','public.portfolio_content_counts(date,date,jsonb)','execute')
     or has_function_privilege('authenticated','public.portfolio_content_inbox(date,date,jsonb,text)','execute')
     or not has_function_privilege('service_role','public.portfolio_content_inbox(date,date,jsonb,text)','execute') then
    raise exception 'Incorrect content function permissions';
  end if;
end;
$$;

rollback;
