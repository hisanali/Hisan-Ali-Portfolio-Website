begin;

-- An explicit handoff takes precedence. Older receipts can use an exact public referring path.
create function public.portfolio_content_bucket(d jsonb, catalogue jsonb) returns text
language sql immutable security invoker set search_path='' as $$
  select coalesce(catalogue ->> path, catalogue ->> (rtrim(path,'/') || '/'), 'unassigned')
  from (select coalesce(nullif(d->>'source_path',''),nullif(d->>'source_page','')) as path) p;
$$;

create function public.portfolio_content_eligible(p_start date,p_end date)
returns setof public.portfolio_enquiries language sql stable security invoker set search_path='' as $$
  select e.* from public.portfolio_enquiries e
  where e.created_at >= (p_start::timestamp at time zone 'Asia/Muscat')
    and e.created_at < ((p_end+1)::timestamp at time zone 'Asia/Muscat')
    and e.status <> 'spam'
    and coalesce(e.details->>'name','') !~* '^Website QA($|\s*[-–—:])'
    and coalesce(e.details->>'message','') !~* '^(Setup test for Hisan[’'']s private enquiry inbox|Synthetic migration verification only|QA TEST ONLY\y)';
$$;

create function public.portfolio_content_counts(p_start date,p_end date,p_catalogue jsonb)
returns jsonb language sql stable security invoker set search_path='' as $$
  select coalesce(jsonb_object_agg(bucket,n),'{}'::jsonb) from (
    select public.portfolio_content_bucket(e.details,p_catalogue) bucket,count(*) n
    from public.portfolio_content_eligible(p_start,p_end) e group by 1
  ) grouped;
$$;

create function public.portfolio_content_inbox(p_start date,p_end date,p_catalogue jsonb,p_source text)
returns setof public.portfolio_enquiries language sql stable security invoker set search_path='' as $$
  select e.* from public.portfolio_content_eligible(p_start,p_end) e
  where public.portfolio_content_bucket(e.details,p_catalogue)=p_source;
$$;

revoke all on function public.portfolio_content_bucket(jsonb,jsonb), public.portfolio_content_eligible(date,date),
  public.portfolio_content_counts(date,date,jsonb), public.portfolio_content_inbox(date,date,jsonb,text) from public,anon,authenticated;
grant execute on function public.portfolio_content_bucket(jsonb,jsonb), public.portfolio_content_eligible(date,date),
  public.portfolio_content_counts(date,date,jsonb), public.portfolio_content_inbox(date,date,jsonb,text) to service_role;
notify pgrst,'reload schema';
commit;
