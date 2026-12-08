begin;
revoke execute on function public.owner_generate_weekly_host_settlements(date) from public, anon;
grant execute on function public.owner_generate_weekly_host_settlements(date) to authenticated;
revoke execute on function public.owner_host_agency_register() from public, anon;
grant execute on function public.owner_host_agency_register() to authenticated;
revoke execute on function public.owner_list_weekly_settlements(date) from public, anon;
grant execute on function public.owner_list_weekly_settlements(date) to authenticated;

create or replace function public.owner_financial_report(
  p_period text, p_from date, p_to date
)
returns table(
  period_start date, recharge_revenue_inr numeric, gems_sold bigint,
  call_gross_gems bigint, call_host_gems bigint, call_platform_gems bigint,
  live_gift_gross_gems bigint, live_gift_host_gems bigint, live_gift_platform_gems bigint,
  party_gift_gross_gems bigint, party_gift_host_gems bigint, party_gift_platform_gems bigint
)
language plpgsql stable security definer
set search_path = public, pg_temp
as $function$
declare v_owner boolean := false;
begin
  if p_period not in ('day','week','month') then raise exception 'Period must be day, week or month'; end if;
  if p_from is null or p_to is null or p_from > p_to or p_to-p_from > 366 then
    raise exception 'Choose a valid date range of at most 367 days';
  end if;
  select coalesce(is_owner,false) into v_owner from public.profiles where id=auth.uid();
  if not (coalesce((auth.jwt()->'app_metadata'->>'role') in ('admin','owner'),false) or coalesce(v_owner,false)) then
    raise exception 'Owner access required';
  end if;
  return query
  with buckets as (
    select generate_series(date_trunc(p_period,p_from::timestamp),date_trunc(p_period,p_to::timestamp),
      case p_period when 'day' then interval '1 day' when 'week' then interval '1 week' else interval '1 month' end)::date bucket
  ),
  payments as (
    select date_trunc(p_period,paid_at)::date bucket,sum(amount_paise)::numeric/100 revenue,sum(gems)::bigint gems
    from public.gem_payment_orders where status='paid' and paid_at>=p_from::timestamptz and paid_at<(p_to+1)::timestamptz group by 1
  ),
  calls as (
    select date_trunc(p_period,created_at)::date bucket,sum(gross_gems)::bigint gross,sum(host_gems)::bigint host,sum(platform_gems)::bigint platform
    from public.host_earnings_ledger where created_at>=p_from::timestamptz and created_at<(p_to+1)::timestamptz group by 1
  ),
  live_gifts as (
    select date_trunc(p_period,created_at)::date bucket,sum(gross_gems)::bigint gross,sum(host_gems)::bigint host,sum(platform_gems)::bigint platform
    from public.host_gift_earnings_ledger where created_at>=p_from::timestamptz and created_at<(p_to+1)::timestamptz group by 1
  ),
  party_gifts as (
    select date_trunc(p_period,created_at)::date bucket,sum(gross_gems)::bigint gross,sum(host_gems)::bigint host,sum(platform_gems)::bigint platform
    from public.party_room_gift_earnings_ledger where created_at>=p_from::timestamptz and created_at<(p_to+1)::timestamptz group by 1
  )
  select b.bucket,coalesce(pay.revenue,0),coalesce(pay.gems,0),
    coalesce(c.gross,0),coalesce(c.host,0),coalesce(c.platform,0),
    coalesce(l.gross,0),coalesce(l.host,0),coalesce(l.platform,0),
    coalesce(pg.gross,0),coalesce(pg.host,0),coalesce(pg.platform,0)
  from buckets b left join payments pay on pay.bucket=b.bucket left join calls c on c.bucket=b.bucket
  left join live_gifts l on l.bucket=b.bucket left join party_gifts pg on pg.bucket=b.bucket order by b.bucket;
end;
$function$;
revoke execute on function public.owner_financial_report(text,date,date) from public, anon;
grant execute on function public.owner_financial_report(text,date,date) to authenticated;
commit;