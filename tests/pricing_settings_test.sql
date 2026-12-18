-- Local test harness: stubs Supabase pieces, applies the real migrations, asserts behaviour.
\set ON_ERROR_STOP on
drop schema if exists public cascade; create schema public;
drop schema if exists auth cascade; create schema auth;
do $$ begin
  if not exists (select 1 from pg_roles where rolname='anon') then create role anon nologin; end if;
  if not exists (select 1 from pg_roles where rolname='authenticated') then create role authenticated nologin; end if;
end $$;
grant usage on schema public to anon, authenticated;
create function auth.uid() returns uuid language sql stable as $$ select nullif(current_setting('test.uid', true), '')::uuid $$;
create table public.owners(uid uuid primary key);
create function public.is_masti_owner() returns boolean language sql stable security definer as $$ select exists(select 1 from public.owners where uid = auth.uid()) $$;
grant execute on function public.is_masti_owner() to anon, authenticated;
grant execute on function auth.uid() to anon, authenticated;
grant usage on schema auth to anon, authenticated;
insert into public.owners values ('00000000-0000-0000-0000-0000000000aa');

\i supabase/migrations/20261217190000_masti_masala_video_call_and_commission_policy.sql
\i supabase/migrations/20261218100000_owner_pricing_settings.sql
-- idempotent re-run
\i supabase/migrations/20261218100000_owner_pricing_settings.sql

-- T1: defaults and fallback (unverified reference => fallback 27)
do $$ begin assert (select public.get_effective_host_share_percent()) = 27, 'T1 fallback should be 27'; end $$;

-- T2: owner can change surcharge to a non-2.30 value on the previously locked tables
set role authenticated; set test.uid = '00000000-0000-0000-0000-0000000000aa';
select call_rate_surcharge_inr from public.owner_update_pricing_settings(p_call_rate_surcharge_inr => 3.10);
update public.masti_video_call_rate_policy set extra_inr_per_minute = 3.10, masti_inr_per_minute = 11.80 where id = '31_120';
update public.masti_commission_tiers set extra_commission_percentage_points = 3, masti_commission_percent = 5 where tier_code = 'A';
reset role;

-- T3: reference only counts once verified; cannot verify without a number
do $$ begin
  begin
    perform set_config('test.uid','00000000-0000-0000-0000-0000000000aa',true);
    set local role authenticated;
    perform public.owner_update_pricing_settings(p_reference_verified => true);
    raise exception 'T3 should have failed';
  exception when check_violation then null; end;
end $$;
set role authenticated; set test.uid = '00000000-0000-0000-0000-0000000000aa';
select public.owner_update_pricing_settings(p_reference_host_share_percent => 25, p_reference_source_note => 'test value');
do $$ begin assert (select public.get_effective_host_share_percent()) = 27, 'T3 unverified reference must not apply'; end $$;
select public.owner_update_pricing_settings(p_reference_verified => true);
do $$ begin assert (select public.get_effective_host_share_percent()) = 27, 'T3 25 + 2 = 27'; end $$;
select public.owner_update_pricing_settings(p_host_commission_extra_points => 5);
do $$ begin assert (select public.get_effective_host_share_percent()) = 30, 'T3 25 + 5 = 30'; end $$;
reset role;

-- T4: non-owner and anonymous are rejected
set role authenticated; set test.uid = '00000000-0000-0000-0000-0000000000bb';
do $$ begin
  begin perform public.owner_update_pricing_settings(p_call_rate_surcharge_inr => 0); raise exception 'T4 non-owner allowed';
  exception when insufficient_privilege then null; end;
  begin update public.platform_pricing_settings set call_rate_surcharge_inr = 0; raise exception 'T4 direct update allowed';
  exception when insufficient_privilege then null; end;
  assert (select count(*) from public.owner_audit_log) = 0, 'T4 audit visible to non-owner';
end $$;
set test.uid = '';
do $$ begin
  begin perform public.owner_update_pricing_settings(p_call_rate_surcharge_inr => 0); raise exception 'T4 anon allowed';
  exception when insufficient_privilege then null; end;
end $$;
reset role;

-- T5: audit log records every owner change; invalid values rejected
do $$ begin assert (select count(*) from public.owner_audit_log) = 4, 'T5 expected 4 audit rows, got ' || (select count(*) from public.owner_audit_log); end $$;
set role authenticated; set test.uid = '00000000-0000-0000-0000-0000000000aa';
do $$ begin
  begin perform public.owner_update_pricing_settings(p_host_commission_extra_points => 150); raise exception 'T5 accepted 150';
  exception when check_violation then null; end;
end $$;
reset role;

-- T6: effective call-rate view only shows verified rows and applies the owner surcharge
do $$ begin assert (select count(*) from public.masti_call_rate_effective) = 0, 'T6 unverified rows must not be effective'; end $$;
update public.masti_video_call_rate_policy set is_verified = true where id = '601_plus';
do $$ begin assert (select masti_inr_per_minute from public.masti_call_rate_effective where id='601_plus') = 13.10, 'T6 10.00 + 3.10 = 13.10'; end $$;
do $$ begin assert (select masti_gems_per_minute from public.masti_call_rate_effective where id='601_plus') = 13100, 'T6 gems'; end $$;

select 'ALL TESTS PASSED' as result;
