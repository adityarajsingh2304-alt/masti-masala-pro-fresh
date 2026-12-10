create table if not exists public.platform_earning_settings (
  id boolean primary key default true check (id),
  host_share_percent numeric(5,2) not null default 27.00 check (host_share_percent = 27.00),
  platform_share_percent numeric(5,2) not null default 73.00 check (platform_share_percent = 73.00),
  gems_per_inr bigint not null default 1000 check (gems_per_inr > 0),
  settlement_timezone text not null default 'Asia/Kolkata',
  settlement_cycle text not null default 'monday_sunday',
  updated_at timestamptz not null default now(),
  updated_by uuid references auth.users(id)
);
insert into public.platform_earning_settings (id) values (true)
on conflict (id) do nothing;

alter table public.platform_earning_settings enable row level security;
drop policy if exists "owner manages platform earning settings" on public.platform_earning_settings;
create policy "owner manages platform earning settings"
on public.platform_earning_settings for all to authenticated
using (public.is_masti_owner())
with check (public.is_masti_owner());
revoke all on public.platform_earning_settings from anon, authenticated;
grant select, insert, update, delete on public.platform_earning_settings to authenticated;

create or replace function public.host_earnings_cash_summary(p_host_user_id uuid default null)
returns table (
  host_user_id uuid,
  gross_gems bigint,
  host_gems bigint,
  platform_gems bigint,
  estimated_host_payout_inr numeric,
  gems_per_inr bigint,
  host_share_percent numeric,
  platform_share_percent numeric
)
language plpgsql
stable
security definer
set search_path = public
as $$
declare
  v_uid uuid := auth.uid();
  v_host uuid;
  v_owner boolean := public.is_masti_owner();
  v_rate bigint;
  v_host_share numeric;
  v_platform_share numeric;
begin
  if v_uid is null then
    raise exception 'Authentication required';
  end if;
  if p_host_user_id is not null and not v_owner and p_host_user_id <> v_uid then
    raise exception 'Owner access required';
  end if;
  v_host := coalesce(p_host_user_id, v_uid);
  select s.gems_per_inr, s.host_share_percent, s.platform_share_percent
    into v_rate, v_host_share, v_platform_share
  from public.platform_earning_settings s where s.id = true;
  v_rate := coalesce(v_rate, 1000);
  v_host_share := coalesce(v_host_share, 27);
  v_platform_share := coalesce(v_platform_share, 73);

  return query
  with ledgers as (
    select l.gross_gems, l.host_gems, l.platform_gems
      from public.host_earnings_ledger l where l.host_user_id = v_host
    union all
    select l.gross_gems, l.host_gems, l.platform_gems
      from public.host_gift_earnings_ledger l where l.host_user_id = v_host
    union all
    select l.gross_gems, l.host_gems, l.platform_gems
      from public.party_room_gift_earnings_ledger l where l.host_user_id = v_host
  )
  select v_host,
         coalesce(sum(ledgers.gross_gems),0)::bigint,
         coalesce(sum(ledgers.host_gems),0)::bigint,
         coalesce(sum(ledgers.platform_gems),0)::bigint,
         round(coalesce(sum(ledgers.host_gems),0)::numeric / v_rate, 2),
         v_rate, v_host_share, v_platform_share
  from ledgers;
end;
$$;

revoke all on function public.host_earnings_cash_summary(uuid) from public, anon;
grant execute on function public.host_earnings_cash_summary(uuid) to authenticated, service_role;
