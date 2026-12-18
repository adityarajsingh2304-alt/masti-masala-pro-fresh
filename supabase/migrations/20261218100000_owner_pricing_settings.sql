-- Owner-configurable pricing settings.
-- Replaces hard-locked "+2.30 INR" / "+2 percentage points" constraints with owner-editable settings,
-- and adds an audit log. No competitor number is hardcoded as verified: a reference host share only
-- takes effect after the owner enters it and marks it verified.

-- 1) Audit log (owner-readable, written only by security definer functions)
create table if not exists public.owner_audit_log (
  id bigint generated always as identity primary key,
  actor uuid not null,
  action text not null,
  details jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);
alter table public.owner_audit_log enable row level security;
drop policy if exists "owner reads audit log" on public.owner_audit_log;
create policy "owner reads audit log" on public.owner_audit_log for select to authenticated using (public.is_masti_owner());
revoke all on public.owner_audit_log from anon, authenticated;
grant select on public.owner_audit_log to authenticated;

-- 2) Singleton settings row
create table if not exists public.platform_pricing_settings (
  id boolean primary key default true check (id),
  call_rate_surcharge_inr numeric(8,2) not null default 2.30 check (call_rate_surcharge_inr >= 0 and call_rate_surcharge_inr <= 1000),
  host_commission_extra_points numeric(5,2) not null default 2.00 check (host_commission_extra_points >= 0 and host_commission_extra_points <= 100),
  reference_host_share_percent numeric(5,2) check (reference_host_share_percent is null or (reference_host_share_percent >= 0 and reference_host_share_percent <= 100)),
  reference_source_note text,
  reference_verified boolean not null default false,
  fallback_host_share_percent numeric(5,2) not null default 27 check (fallback_host_share_percent >= 0 and fallback_host_share_percent <= 100),
  updated_by uuid,
  updated_at timestamptz not null default now(),
  check (not reference_verified or reference_host_share_percent is not null)
);
insert into public.platform_pricing_settings (id) values (true) on conflict (id) do nothing;
alter table public.platform_pricing_settings enable row level security;
drop policy if exists "authenticated read pricing settings" on public.platform_pricing_settings;
create policy "authenticated read pricing settings" on public.platform_pricing_settings for select to authenticated using (true);
revoke all on public.platform_pricing_settings from anon, authenticated;
grant select on public.platform_pricing_settings to authenticated;

-- 3) Effective host share: verified reference + extra points (capped at 100), else the configured fallback.
create or replace function public.get_effective_host_share_percent()
returns numeric language sql stable security definer set search_path = public as $$
  select case when reference_verified and reference_host_share_percent is not null
              then least(100, reference_host_share_percent + host_commission_extra_points)
              else fallback_host_share_percent end
  from public.platform_pricing_settings where id = true;
$$;
revoke all on function public.get_effective_host_share_percent() from public, anon;
grant execute on function public.get_effective_host_share_percent() to authenticated;

-- 4) Owner-only update (validated, audited). Null arguments leave a field unchanged.
create or replace function public.owner_update_pricing_settings(
  p_call_rate_surcharge_inr numeric default null,
  p_host_commission_extra_points numeric default null,
  p_reference_host_share_percent numeric default null,
  p_reference_source_note text default null,
  p_reference_verified boolean default null,
  p_fallback_host_share_percent numeric default null
) returns public.platform_pricing_settings
language plpgsql security definer set search_path = public as $$
declare v_old public.platform_pricing_settings; v_new public.platform_pricing_settings;
begin
  if auth.uid() is null or not public.is_masti_owner() then
    raise exception 'owner only' using errcode = '42501';
  end if;
  select * into v_old from public.platform_pricing_settings where id = true for update;
  update public.platform_pricing_settings set
    call_rate_surcharge_inr = coalesce(p_call_rate_surcharge_inr, call_rate_surcharge_inr),
    host_commission_extra_points = coalesce(p_host_commission_extra_points, host_commission_extra_points),
    reference_host_share_percent = coalesce(p_reference_host_share_percent, reference_host_share_percent),
    reference_source_note = coalesce(p_reference_source_note, reference_source_note),
    reference_verified = coalesce(p_reference_verified, reference_verified),
    fallback_host_share_percent = coalesce(p_fallback_host_share_percent, fallback_host_share_percent),
    updated_by = auth.uid(), updated_at = now()
  where id = true returning * into v_new;
  insert into public.owner_audit_log (actor, action, details)
  values (auth.uid(), 'update_pricing_settings', jsonb_build_object('before', to_jsonb(v_old), 'after', to_jsonb(v_new)));
  return v_new;
end $$;
revoke all on function public.owner_update_pricing_settings(numeric,numeric,numeric,text,boolean,numeric) from public, anon;
grant execute on function public.owner_update_pricing_settings(numeric,numeric,numeric,text,boolean,numeric) to authenticated;

-- 5) Unlock the policy tables: drop the constraints that fixed +2.30 / +2.00 and derived columns.
do $$
declare r record;
begin
  for r in
    select c.conrelid::regclass as tbl, c.conname
    from pg_constraint c
    where c.contype = 'c'
      and c.conrelid in ('public.masti_video_call_rate_policy'::regclass, 'public.masti_commission_tiers'::regclass)
      and pg_get_constraintdef(c.oid) ~ 'extra_inr_per_minute|extra_commission_percentage_points|masti_inr_per_minute|masti_commission_percent'
  loop
    execute format('alter table %s drop constraint %I', r.tbl, r.conname);
  end loop;
end $$;

-- Existing HiiClub-derived rows came from unverified screenshots: flag them so nothing treats them as verified.
alter table public.masti_video_call_rate_policy add column if not exists is_verified boolean not null default false;
alter table public.masti_commission_tiers add column if not exists is_verified boolean not null default false;
update public.masti_video_call_rate_policy set is_verified = false where policy_source = 'User-supplied HiiClub policy screenshots';
update public.masti_commission_tiers set is_verified = false where policy_source = 'User-supplied HiiClub policy screenshots';

-- 6) Effective per-minute rates: reference + owner surcharge, only for rows the owner has verified.
create or replace view public.masti_call_rate_effective with (security_invoker = true) as
select p.id, p.duration_label, p.min_duration_seconds, p.max_duration_seconds,
       p.hiiclub_inr_per_minute as reference_inr_per_minute,
       s.call_rate_surcharge_inr,
       p.hiiclub_inr_per_minute + s.call_rate_surcharge_inr as masti_inr_per_minute,
       round((p.hiiclub_inr_per_minute + s.call_rate_surcharge_inr) * p.gems_per_inr)::integer as masti_gems_per_minute
from public.masti_video_call_rate_policy p
cross join public.platform_pricing_settings s
where p.is_verified;
grant select on public.masti_call_rate_effective to authenticated;
