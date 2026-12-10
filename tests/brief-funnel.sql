-- Verify the aggregate with fictional rows in a transaction.
begin;
set local role service_role;
do $$
declare
  t timestamptz := now()-interval '10 minutes';
  d date := (t at time zone 'Asia/Muscat')::date;
  last_day date := (now() at time zone 'Asia/Muscat')::date;
  a uuid := gen_random_uuid(); b uuid := gen_random_uuid(); c uuid := gen_random_uuid(); legacy uuid := gen_random_uuid();
  before_counts bigint[]; after_counts bigint[];
begin
  if has_function_privilege('anon','public.portfolio_brief_funnel(date,date)','execute')
    or has_function_privilege('authenticated','public.portfolio_brief_funnel(date,date)','execute')
    then raise exception 'Owner-only report exposed'; end if;
  select array[visits,contact,started,received] into before_counts from public.portfolio_brief_funnel(d,last_day) where device='mobile';
  before_counts := coalesce(before_counts,array[0,0,0,0]::bigint[]);
  insert into public.portfolio_activity(id,received_at,event_name,page,label,target,area,device,session_id,metadata)
    select gen_random_uuid(),t+step*interval '1 second',kind,page,'','','content','mobile',sid,marker from (values
     (a,0,'page_view','/','{"brief_funnel":1}'::jsonb),(a,1,'page_view','/ar/contact/','{"brief_funnel":1}'),
     (a,2,'brief_start','/ar/contact/','{}'),(a,3,'brief_start','/ar/contact/','{}'),
     (b,0,'page_view','/contact/','{"brief_funnel":1}'),(b,1,'brief_start','/contact/','{}'),(b,2,'lead_form','/contact/','{}'),
     (c,0,'brief_start','/contact/','{}'),(c,1,'page_view','/contact/','{"brief_funnel":1}'),
     (legacy,0,'page_view','/contact/','{}'),(null::uuid,0,'page_view','/contact/','{}'),
     (gen_random_uuid(),0,'page_view','/contact/','{"environment":"local-preview","brief_funnel":1}')
    ) v(sid,step,kind,page,marker);
  insert into public.portfolio_enquiries(id,created_at,session_id,status,details) values
    (gen_random_uuid(),t+interval '5 seconds',a,'new','{}'),(gen_random_uuid(),t+interval '6 seconds',a,'new','{}'),
    (gen_random_uuid(),t+interval '5 seconds',b,'new','{"source_type":"manual"}'),
    (gen_random_uuid(),t+interval '5 seconds',b,'new','{"message":"QA TEST ONLY"}'),
    (gen_random_uuid(),t+interval '5 seconds',b,'spam','{}'),(gen_random_uuid(),t,b,'new','{}'),
    (gen_random_uuid(),t+interval '5 seconds',null,'new','{}');
  select array[visits,contact,started,received] into after_counts from public.portfolio_brief_funnel(d,last_day) where device='mobile';
  if after_counts is distinct from array[before_counts[1]+3,before_counts[2]+3,before_counts[3]+2,before_counts[4]+1]
    then raise exception 'Incorrect ordered, deduplicated or verified counts'; end if;
end $$;
rollback;
