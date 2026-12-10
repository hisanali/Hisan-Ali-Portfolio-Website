begin;
alter table public.portfolio_activity drop constraint portfolio_activity_event_name_check;
alter table public.portfolio_activity add constraint portfolio_activity_event_name_check check (event_name in
 ('page_view','site_click','share','control_change','brief_start','form_submit','lead_whatsapp','lead_email','lead_phone','lead_form','cta_contact','file_download','heartbeat','scroll_depth','page_exit','location_shared','location_revoked','rage_click'));
create function public.portfolio_brief_funnel(p_start date, p_end date)
returns table(device text, visits bigint, contact bigint, started bigint, received bigint)
language sql stable security invoker set search_path='' as $$
  with bounds as (
    select greatest(p_start::timestamp at time zone 'Asia/Muscat', now()-interval '30 days') as lo,
           (p_end+1)::timestamp at time zone 'Asia/Muscat' as hi
  ), events as materialized (
    select a.session_id, a.id, a.device, a.event_name, a.page,
           coalesce((a.metadata->>'occurred_at')::timestamptz,a.received_at) as at_time
    from public.portfolio_activity a cross join bounds b
    where a.received_at >= b.lo-interval '5 minutes' and a.received_at < b.hi+interval '5 minutes'
      and a.session_id is not null and a.metadata->>'environment' is distinct from 'local-preview'
      and (a.event_name='brief_start' or (a.event_name='page_view' and a.metadata->>'brief_funnel'='1'))
  ), windowed as (
    select e.* from events e cross join bounds b where e.at_time>=b.lo and e.at_time<b.hi
  ), visits as (
    select distinct on (session_id) session_id,device,at_time from windowed where event_name='page_view'
    order by session_id,at_time,id
  ), contacts as (
    select e.session_id,min(e.at_time) as at_time from windowed e join visits v using(session_id)
    where e.event_name='page_view' and e.page ~ '^/(ar/)?contact(/(index[.]html)?)?$' and e.at_time>=v.at_time group by e.session_id
  ), starts as (
    select e.session_id,min(e.at_time) as at_time from windowed e join contacts c using(session_id)
    where e.event_name='brief_start' and e.at_time>=c.at_time group by e.session_id
  ), receipts as (
    select distinct s.session_id from starts s join public.portfolio_content_eligible(p_start,p_end) r
    on r.session_id=s.session_id and r.created_at>=s.at_time where r.details->>'source_type' is distinct from 'manual'
  )
  select v.device,count(*),count(c.session_id),count(s.session_id),count(r.session_id)
  from visits v left join contacts c using(session_id) left join starts s using(session_id) left join receipts r using(session_id)
  group by v.device;
$$;
revoke all on function public.portfolio_brief_funnel(date,date) from public,anon,authenticated;
grant execute on function public.portfolio_brief_funnel(date,date) to service_role;
notify pgrst,'reload schema';
commit;
