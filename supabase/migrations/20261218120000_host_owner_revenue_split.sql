-- Masti Masala Pro: enforce the final 60% host / 40% platform model.
-- Host-selected private-call rates are 1,800..25,000 Gems/min in 100-Gem steps.

-- Existing ledgers are empty in the live project; replace the obsolete 27:73 checks.
alter table public.host_earnings_ledger drop constraint if exists host_earnings_ledger_host_split_27_check;
alter table public.host_earnings_ledger drop constraint if exists host_earnings_ledger_platform_split_73_check;
alter table public.host_earnings_ledger
  add constraint host_earnings_ledger_host_split_60_check
  check (host_gems = floor(gross_gems * 0.60)::bigint),
  add constraint host_earnings_ledger_platform_split_40_check
  check (platform_gems = gross_gems - floor(gross_gems * 0.60)::bigint);

alter table public.host_gift_earnings_ledger drop constraint if exists host_gift_earnings_host_27;
alter table public.host_gift_earnings_ledger drop constraint if exists host_gift_earnings_platform_73;
alter table public.host_gift_earnings_ledger
  add constraint host_gift_earnings_host_split_60
  check (host_gems = floor(gross_gems * 0.60)::bigint),
  add constraint host_gift_earnings_platform_split_40
  check (platform_gems = gross_gems - floor(gross_gems * 0.60)::bigint);

alter table public.party_room_gift_earnings_ledger drop constraint if exists party_room_gift_earnings_host_27;
alter table public.party_room_gift_earnings_ledger drop constraint if exists party_room_gift_earnings_platform_73;
alter table public.party_room_gift_earnings_ledger
  add constraint party_room_gift_earnings_host_split_60
  check (host_gems = floor(gross_gems * 0.60)::bigint),
  add constraint party_room_gift_earnings_platform_split_40
  check (platform_gems = gross_gems - floor(gross_gems * 0.60)::bigint);

alter table public.host_profile_gift_earnings_ledger
  add constraint host_profile_gift_earnings_host_split_60
  check (host_gems = floor(gross_gems * 0.60)::bigint),
  add constraint host_profile_gift_earnings_platform_split_40
  check (platform_gems = gross_gems - floor(gross_gems * 0.60)::bigint);

-- Enforce the selected-rate increments at the database boundary.
alter table public.host_rate_settings
  add constraint host_rate_settings_rate_step_100
  check (mod(rate_gems_per_minute, 100) = 0);

-- Normalize any existing settings row to the confirmed split.
update public.host_rate_settings
set host_share_percent = 60.00,
    platform_share_percent = 40.00,
    updated_at = now()
where host_share_percent <> 60.00 or platform_share_percent <> 40.00;

update public.platform_earning_settings
set host_share_percent = 60.00,
    platform_share_percent = 40.00,
    updated_at = now()
where id = true
  and (host_share_percent <> 60.00 or platform_share_percent <> 40.00);

-- Host rate changes are authenticated, approved-host only, and always 60/40.
create or replace function public.set_my_host_call_rate(p_rate_gems_per_minute integer)
returns table(rate_gems_per_minute integer, next_change_at timestamptz)
language plpgsql
security definer
set search_path = ''
as $function$
declare
  v_user uuid := auth.uid();
  v_host public.host_applications%rowtype;
begin
  if v_user is null then
    raise exception 'Authentication required' using errcode = '28000';
  end if;
  if p_rate_gems_per_minute is null
     or p_rate_gems_per_minute < 1800
     or p_rate_gems_per_minute > 25000
     or mod(p_rate_gems_per_minute, 100) <> 0 then
    raise exception 'Choose a rate from 1,800 to 25,000 Gems per minute in 100-Gem steps';
  end if;
  select * into v_host
  from public.host_applications
  where user_id = v_user
    and application_status = 'approved'
    and verification_status = 'verified';
  if not found or v_host.gender <> 'female' then
    raise exception 'Approved and verified female host access is required';
  end if;
  insert into public.host_rate_settings(
    host_user_id, rate_gems_per_minute, host_share_percent,
    platform_share_percent, updated_by, updated_at
  )
  values (v_user, p_rate_gems_per_minute, 60.00, 40.00, v_user, now())
  on conflict (host_user_id) do update
    set rate_gems_per_minute = excluded.rate_gems_per_minute,
        host_share_percent = 60.00,
        platform_share_percent = 40.00,
        updated_by = v_user,
        updated_at = now();
  return query select p_rate_gems_per_minute, null::timestamptz;
end;
$function$;
revoke all on function public.set_my_host_call_rate(integer) from public, anon;
grant execute on function public.set_my_host_call_rate(integer) to authenticated;

-- Fix the new-host initializer: the previous 70/30 seed contradicted the 60/40 checks.
create or replace function public.start_host_rate_trial()
returns table(
  rate_gems_per_minute integer,
  trial_started_at timestamptz,
  rate_unlocks_at timestamptz
)
language plpgsql
security definer
set search_path = ''
as $function$
declare
  v_user uuid := auth.uid();
  v_started timestamptz;
  v_rate integer;
begin
  if v_user is null then raise exception 'Authentication required' using errcode = '28000'; end if;
  update public.host_applications
  set host_rate_started_at = coalesce(host_rate_started_at, now())
  where user_id = v_user
    and application_status = 'approved'
    and verification_status = 'verified'
    and gender = 'female'
  returning host_rate_started_at into v_started;
  if v_started is null then raise exception 'Host approval and identity verification are required'; end if;
  insert into public.host_rate_settings(
    host_user_id, rate_gems_per_minute, host_share_percent, platform_share_percent
  )
  values (v_user, 1800, 60.00, 40.00)
  on conflict (host_user_id) do update
    set host_share_percent = 60.00,
        platform_share_percent = 40.00;
  select h.rate_gems_per_minute into v_rate
  from public.host_rate_settings h where h.host_user_id = v_user;
  return query select v_rate, v_started, v_started + interval '7 days';
end;
$function$;
revoke all on function public.start_host_rate_trial() from public, anon;
grant execute on function public.start_host_rate_trial() to authenticated;

-- Owner-only immutable audit trail for the revenue model.
create table if not exists public.owner_audit_log (
  id bigint generated always as identity primary key,
  actor uuid not null,
  action text not null,
  details jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);
alter table public.owner_audit_log enable row level security;
drop policy if exists "owner reads audit log" on public.owner_audit_log;
create policy "owner reads audit log"
  on public.owner_audit_log for select to authenticated
  using (public.is_masti_owner());
revoke all on public.owner_audit_log from anon, authenticated;
grant select on public.owner_audit_log to authenticated;

insert into public.owner_audit_log(actor, action, details)
values (
  '0b239fc0-931b-4fb1-98a9-0b88e4ec8eed'::uuid,
  'confirm_host_60_platform_40_model',
  jsonb_build_object(
    'host_share_percent', 60,
    'platform_share_percent', 40,
    'rate_min_gems_per_minute', 1800,
    'rate_max_gems_per_minute', 25000,
    'rate_step_gems', 100,
    'sources', jsonb_build_array('private_video_calls','live_gifts','profile_gifts','party_room_gifts')
  )
);

create or replace function public.owner_get_revenue_summary()
returns jsonb
language plpgsql
stable
security definer
set search_path = ''
as $function$
declare
  v_calls record;
  v_live record;
  v_profile record;
  v_party record;
  v_audit jsonb;
begin
  if not public.is_masti_owner() then
    raise exception 'Owner only' using errcode = '42501';
  end if;
  select coalesce(sum(gross_gems),0)::bigint gross,
         coalesce(sum(host_gems),0)::bigint host,
         coalesce(sum(platform_gems),0)::bigint platform,
         count(*)::bigint transactions
    into v_calls from public.host_earnings_ledger;
  select coalesce(sum(gross_gems),0)::bigint gross,
         coalesce(sum(host_gems),0)::bigint host,
         coalesce(sum(platform_gems),0)::bigint platform,
         count(*)::bigint transactions
    into v_live from public.host_gift_earnings_ledger;
  select coalesce(sum(gross_gems),0)::bigint gross,
         coalesce(sum(host_gems),0)::bigint host,
         coalesce(sum(platform_gems),0)::bigint platform,
         count(*)::bigint transactions
    into v_profile from public.host_profile_gift_earnings_ledger;
  select coalesce(sum(gross_gems),0)::bigint gross,
         coalesce(sum(host_gems),0)::bigint host,
         coalesce(sum(platform_gems),0)::bigint platform,
         count(*)::bigint transactions
    into v_party from public.party_room_gift_earnings_ledger;
  select coalesce(jsonb_agg(to_jsonb(x)), '[]'::jsonb) into v_audit
  from (
    select action, details, created_at
    from public.owner_audit_log
    order by created_at desc
    limit 20
  ) x;
  return jsonb_build_object(
    'host_share_percent',60,
    'platform_share_percent',40,
    'currency','Gems',
    'sources',jsonb_build_array(
      jsonb_build_object('source','1-to-1 video calls','gross_gems',v_calls.gross,'host_gems',v_calls.host,'platform_gems',v_calls.platform,'transactions',v_calls.transactions),
      jsonb_build_object('source','Live video gifts','gross_gems',v_live.gross,'host_gems',v_live.host,'platform_gems',v_live.platform,'transactions',v_live.transactions),
      jsonb_build_object('source','1-to-1 profile gifts','gross_gems',v_profile.gross,'host_gems',v_profile.host,'platform_gems',v_profile.platform,'transactions',v_profile.transactions),
      jsonb_build_object('source','Party room gifts','gross_gems',v_party.gross,'host_gems',v_party.host,'platform_gems',v_party.platform,'transactions',v_party.transactions)
    ),
    'audit',v_audit
  );
end;
$function$;
revoke all on function public.owner_get_revenue_summary() from public, anon;
grant execute on function public.owner_get_revenue_summary() to authenticated;
