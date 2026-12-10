begin;

-- Last recorded status change in the window wins, including a reopening.
create function public.portfolio_period_outcomes(p_start date, p_end date)
returns table (enquiry_id uuid, outcome text) language sql stable security invoker set search_path='' as $$
  select s.enquiry_id,s.outcome from (
    select distinct on (ev.enquiry_id) ev.enquiry_id,ev.changes->>'status_to' as outcome
    from public.portfolio_enquiry_events ev
    where ev.recorded_at >= (p_start::timestamp at time zone 'Asia/Muscat')
      and ev.recorded_at < ((p_end+1)::timestamp at time zone 'Asia/Muscat')
      and ev.changes ? 'status_to'
    order by ev.enquiry_id, ev.recorded_at desc, ev.id desc
  ) s where s.outcome in ('won','lost');
$$;
create index portfolio_outcome_period_idx on public.portfolio_enquiry_events(recorded_at,enquiry_id) where changes ? 'status_to';

create function public.portfolio_outcome_inbox(p_start date, p_end date, p_outcome text)
returns setof public.portfolio_enquiries language sql stable security invoker set search_path='' as $$
  select e.* from public.portfolio_period_outcomes(p_start,p_end) o
  join public.portfolio_content_eligible('-infinity','infinity') e on e.id=o.enquiry_id
  where o.outcome=p_outcome;
$$;

create function public.portfolio_report_overview(p_start date, p_end date)
returns jsonb language sql stable security invoker set search_path='' as $$
  with cohort as materialized (
    select id,created_at from public.portfolio_content_eligible(p_start,p_end)
  ), replies as (
    select c.id, extract(epoch from min((ev.changes->>'sent_at')::timestamptz)-c.created_at) as seconds
    from cohort c join public.portfolio_enquiry_events ev on ev.enquiry_id=c.id
    where ev.command->>'kind'='reply' and (ev.changes->>'sent_at')::timestamptz>=c.created_at
    group by c.id,c.created_at
  ), daily as (
    select (created_at at time zone 'Asia/Muscat')::date as day,count(*) as n from cohort group by 1
  ), work as (
    select count(*) filter (where status in ('new','read') and first_replied_at is null) as unanswered,
      count(*) filter (where due_on <= (now() at time zone 'Asia/Muscat')::date) as due
    from public.portfolio_content_eligible('-infinity','infinity') where status in ('new','read','contacted','qualified')
  ), outcomes as (
    select o.outcome from public.portfolio_period_outcomes(p_start,p_end) o
    join public.portfolio_content_eligible('-infinity','infinity') e on e.id=o.enquiry_id
  )
  select jsonb_build_object(
    'unanswered',work.unanswered,'due',work.due,
    'won',(select count(*) from outcomes where outcome='won'),
    'lost',(select count(*) from outcomes where outcome='lost'),
    'submitted',(select count(*) from cohort),
    'replied',(select count(*) from replies),
    'medianSeconds',(select percentile_cont(0.5) within group(order by seconds) from replies),
    'daily',(select coalesce(jsonb_object_agg(day,n),'{}'::jsonb) from daily)
  ) from work;
$$;
revoke all on function public.portfolio_period_outcomes(date,date), public.portfolio_outcome_inbox(date,date,text),
  public.portfolio_report_overview(date,date) from public,anon,authenticated;
grant execute on function public.portfolio_period_outcomes(date,date), public.portfolio_outcome_inbox(date,date,text),
  public.portfolio_report_overview(date,date) to service_role;
notify pgrst,'reload schema';
commit;
