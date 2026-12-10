create or replace function public.owner_weekly_host_earnings_breakdown(p_week_start date)
returns table(
 host_user_id uuid,
 host_name text,
 masti_id bigint,
 gross_gems bigint,
 host_gems bigint,
 platform_gems bigint,
 payout_amount_inr numeric,
 payout_status text,
 payout_upi_id text
)
language plpgsql
stable
security definer
set search_path = public, pg_temp
as $function$
declare
 v_rate bigint;
begin
 if not (
   coalesce(auth.jwt()->'app_metadata'->>'role' in ('admin','owner'),false)
   or exists(select 1 from public.profiles where id=auth.uid() and is_owner=true)
 ) then
   raise exception 'Owner access required';
 end if;
 if p_week_start is null or extract(isodow from p_week_start) <> 1 then
   raise exception 'Week start must be a Monday';
 end if;
 select coalesce(max(gems_per_inr),1000) into v_rate
 from public.platform_earning_settings where id=true;
 if v_rate is null or v_rate <= 0 then v_rate := 1000; end if;
 return query
 with ledger_rows as (
   select l.host_user_id,l.gross_gems,l.host_gems,l.platform_gems
   from public.host_earnings_ledger l
   where (l.created_at at time zone 'Asia/Kolkata') >= p_week_start::timestamp
     and (l.created_at at time zone 'Asia/Kolkata') < (p_week_start + 7)::timestamp
   union all
   select l.host_user_id,l.gross_gems,l.host_gems,l.platform_gems
   from public.host_gift_earnings_ledger l
   where (l.created_at at time zone 'Asia/Kolkata') >= p_week_start::timestamp
     and (l.created_at at time zone 'Asia/Kolkata') < (p_week_start + 7)::timestamp
   union all
   select l.host_user_id,l.gross_gems,l.host_gems,l.platform_gems
   from public.party_room_gift_earnings_ledger l
   where (l.created_at at time zone 'Asia/Kolkata') >= p_week_start::timestamp
     and (l.created_at at time zone 'Asia/Kolkata') < (p_week_start + 7)::timestamp
 ), totals as (
   select x.host_user_id,
          sum(x.gross_gems)::bigint as gross_gems,
          sum(x.host_gems)::bigint as host_gems,
          sum(x.platform_gems)::bigint as platform_gems
   from ledger_rows x
   group by x.host_user_id
 )
 select t.host_user_id,
        coalesce(p.display_name,'Host')::text,
        p.user_number,
        t.gross_gems,
        t.host_gems,
        t.platform_gems,
        coalesce(s.payout_amount_inr, round(t.host_gems::numeric / v_rate,2)),
        coalesce(s.status,'pending')::text,
        s.payout_upi_id
 from totals t
 left join public.profiles p on p.id=t.host_user_id
 left join public.host_weekly_settlements s
   on s.host_user_id=t.host_user_id and s.week_start=p_week_start
 order by t.host_gems desc, p.display_name;
end;
$function$;
revoke all on function public.owner_weekly_host_earnings_breakdown(date) from public, anon;
grant execute on function public.owner_weekly_host_earnings_breakdown(date) to authenticated, service_role;
