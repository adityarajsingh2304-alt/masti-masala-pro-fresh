-- Profile save permissions and host-controlled call rates.
grant select, insert, update on table public.profiles to authenticated;

alter table public.host_rate_settings
  drop constraint if exists host_rate_settings_rate_gems_per_minute_fixed;
alter table public.host_rate_settings
  drop constraint if exists host_rate_settings_rate_gems_per_minute_range;
alter table public.host_rate_settings
  add constraint host_rate_settings_rate_gems_per_minute_range
  check (rate_gems_per_minute between 1800 and 25000);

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
    raise exception 'Authentication required';
  end if;
  if p_rate_gems_per_minute is null or p_rate_gems_per_minute < 1800 or p_rate_gems_per_minute > 25000 then
    raise exception 'Choose a rate from 1,800 to 25,000 Gems per minute';
  end if;
  select * into v_host
  from public.host_applications
  where user_id = v_user
    and application_status = 'approved'
    and verification_status = 'verified';
  if not found or v_host.gender <> 'female' then
    raise exception 'Approved and verified female host access is required';
  end if;
  insert into public.host_rate_settings(host_user_id, rate_gems_per_minute)
  values (v_user, p_rate_gems_per_minute)
  on conflict (host_user_id) do update
    set rate_gems_per_minute = excluded.rate_gems_per_minute,
        updated_at = now();
  return query select p_rate_gems_per_minute, null::timestamptz;
end;
$function$;

revoke all on function public.set_my_host_call_rate(integer) from public;
grant execute on function public.set_my_host_call_rate(integer) to authenticated;
