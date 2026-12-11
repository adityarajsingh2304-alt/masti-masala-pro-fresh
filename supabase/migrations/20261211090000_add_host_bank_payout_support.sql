-- Host payout profile supports UPI or bank transfer beneficiary references.
-- Full bank account numbers are intentionally NOT stored in public tables.
alter table public.host_payout_profiles
  alter column upi_id drop not null,
  add column if not exists payout_method text not null default 'upi',
  add column if not exists bank_account_holder text,
  add column if not exists bank_account_last4 text,
  add column if not exists bank_ifsc text,
  add column if not exists payout_provider_fund_account_id text;

alter table public.host_payout_profiles
  add constraint host_payout_profiles_payout_method_check
  check (payout_method in ('upi','bank')),
  add constraint host_payout_profiles_bank_details_check
  check (
    (payout_method = 'upi' and upi_id is not null and char_length(upi_id) between 3 and 120 and position('@' in upi_id) > 1)
    or
    (payout_method = 'bank' and bank_account_holder is not null
      and char_length(bank_account_holder) between 2 and 80
      and bank_account_last4 ~ '^[0-9]{4}$'
      and bank_ifsc ~ '^[A-Z]{4}0[A-Z0-9]{6}$')
  );

alter table public.host_weekly_settlements
  add column if not exists payout_method text,
  add column if not exists payout_bank_account_holder text,
  add column if not exists payout_bank_account_last4 text,
  add column if not exists payout_bank_ifsc text,
  add column if not exists payout_provider_fund_account_id text;

comment on column public.host_payout_profiles.bank_account_last4 is 'Only last four digits; never store full bank account number in this table.';
comment on column public.host_payout_profiles.payout_provider_fund_account_id is 'Opaque beneficiary/fund-account ID from the configured payout provider; not a bank account number.';

-- Updated weekly settlement generator snapshots the selected payout route.
create or replace function public.owner_generate_weekly_host_settlements(p_week_start date)
returns integer
language plpgsql
security definer
set search_path to 'public', 'pg_temp'
as $function$
declare v_count integer; v_rate bigint;
begin
  if auth.uid() is null or not public.is_masti_owner() then raise exception 'Owner access required'; end if;
  if p_week_start is null or extract(isodow from p_week_start) <> 1 then raise exception 'Week start must be a Monday'; end if;
  select gems_per_inr into v_rate from public.platform_earning_settings where id = true;
  v_rate := greatest(1, coalesce(v_rate, 1000));
  with weekly as (
    select host_user_id, sum(call_gems)::bigint call_gems, sum(live_gift_gems)::bigint live_gift_gems, sum(party_gift_gems)::bigint party_gift_gems
    from (
      select host_user_id, sum(host_gems)::bigint call_gems, 0::bigint live_gift_gems, 0::bigint party_gift_gems
      from public.host_earnings_ledger where (created_at at time zone 'Asia/Kolkata')::date >= p_week_start and (created_at at time zone 'Asia/Kolkata')::date < p_week_start + 7 group by host_user_id
      union all
      select host_user_id, 0::bigint, sum(host_gems)::bigint, 0::bigint
      from public.host_gift_earnings_ledger where (created_at at time zone 'Asia/Kolkata')::date >= p_week_start and (created_at at time zone 'Asia/Kolkata')::date < p_week_start + 7 group by host_user_id
      union all
      select host_user_id, 0::bigint, 0::bigint, sum(host_gems)::bigint
      from public.party_room_gift_earnings_ledger where (created_at at time zone 'Asia/Kolkata')::date >= p_week_start and (created_at at time zone 'Asia/Kolkata')::date < p_week_start + 7 group by host_user_id
    ) x group by host_user_id
  )
  insert into public.host_weekly_settlements(
    host_user_id,week_start,week_end,call_gems,live_gift_gems,party_gift_gems,host_total_gems,
    payout_holder_name,payout_upi_id,payout_amount_inr,status,payout_method,
    payout_bank_account_holder,payout_bank_account_last4,payout_bank_ifsc,payout_provider_fund_account_id
  )
  select w.host_user_id,p_week_start,p_week_start+6,w.call_gems,w.live_gift_gems,w.party_gift_gems,
    w.call_gems+w.live_gift_gems+w.party_gift_gems,hp.holder_name,hp.upi_id,
    round((w.call_gems+w.live_gift_gems+w.party_gift_gems)::numeric/v_rate,2),'pending',
    hp.payout_method,hp.bank_account_holder,hp.bank_account_last4,hp.bank_ifsc,hp.payout_provider_fund_account_id
  from weekly w left join public.host_payout_profiles hp on hp.user_id=w.host_user_id
  where w.call_gems+w.live_gift_gems+w.party_gift_gems>0
  on conflict(host_user_id,week_start) do update set
    call_gems=excluded.call_gems,live_gift_gems=excluded.live_gift_gems,party_gift_gems=excluded.party_gift_gems,
    host_total_gems=excluded.host_total_gems,
    payout_holder_name=coalesce(excluded.payout_holder_name,public.host_weekly_settlements.payout_holder_name),
    payout_upi_id=coalesce(excluded.payout_upi_id,public.host_weekly_settlements.payout_upi_id),
    payout_method=coalesce(excluded.payout_method,public.host_weekly_settlements.payout_method),
    payout_bank_account_holder=coalesce(excluded.payout_bank_account_holder,public.host_weekly_settlements.payout_bank_account_holder),
    payout_bank_account_last4=coalesce(excluded.payout_bank_account_last4,public.host_weekly_settlements.payout_bank_account_last4),
    payout_bank_ifsc=coalesce(excluded.payout_bank_ifsc,public.host_weekly_settlements.payout_bank_ifsc),
    payout_provider_fund_account_id=coalesce(excluded.payout_provider_fund_account_id,public.host_weekly_settlements.payout_provider_fund_account_id),
    payout_amount_inr=excluded.payout_amount_inr
  where public.host_weekly_settlements.status<>'paid';
  get diagnostics v_count=row_count; return v_count;
end;
$function$;
