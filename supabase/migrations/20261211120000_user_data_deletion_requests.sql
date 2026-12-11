create table if not exists public.user_data_deletion_requests (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  data_categories text[] not null,
  reason text,
  status text not null default 'open'
    check (status in ('open','reviewing','completed','denied','cancelled')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint user_data_deletion_categories_count check (cardinality(data_categories) between 1 and 7),
  constraint user_data_deletion_reason_length check (reason is null or char_length(reason) <= 1000)
);
create index if not exists user_data_deletion_requests_user_created_idx
  on public.user_data_deletion_requests(user_id, created_at desc);
create index if not exists user_data_deletion_requests_status_created_idx
  on public.user_data_deletion_requests(status, created_at desc);
alter table public.user_data_deletion_requests enable row level security;
revoke all on public.user_data_deletion_requests from anon, authenticated;

create or replace function public.request_my_data_deletion(p_categories text[], p_reason text default null)
returns uuid language plpgsql security definer set search_path = ''
as $$
declare v_user_id uuid := auth.uid(); v_request_id uuid;
begin
  if v_user_id is null then raise exception 'Sign in required' using errcode = '42501'; end if;
  if p_categories is null or cardinality(p_categories) < 1 or cardinality(p_categories) > 7 then
    raise exception 'Select between 1 and 7 data categories';
  end if;
  if exists (select 1 from unnest(p_categories) as selected(category)
    where selected.category not in ('profile','photos','videos','messages','app_activity','device_ids','other')) then
    raise exception 'One or more selected data categories are invalid';
  end if;
  if p_reason is not null and char_length(p_reason) > 1000 then raise exception 'Reason must be 1000 characters or fewer'; end if;
  if exists (select 1 from public.user_data_deletion_requests r
    where r.user_id = v_user_id and r.status in ('open','reviewing')) then
    raise exception 'You already have an active data deletion request';
  end if;
  insert into public.user_data_deletion_requests(user_id,data_categories,reason)
  values (v_user_id, array(select distinct x from unnest(p_categories) as x), nullif(trim(p_reason),''))
  returning id into v_request_id;
  return v_request_id;
end;
$$;

create or replace function public.get_my_data_deletion_requests()
returns table(id uuid, data_categories text[], reason text, status text, created_at timestamptz, updated_at timestamptz)
language sql security definer set search_path = ''
as $$
  select r.id, r.data_categories, r.reason, r.status, r.created_at, r.updated_at
  from public.user_data_deletion_requests r where r.user_id = auth.uid()
  order by r.created_at desc limit 5;
$$;

create or replace function public.cancel_my_data_deletion_request(p_request_id uuid)
returns boolean language plpgsql security definer set search_path = ''
as $$
begin
  update public.user_data_deletion_requests set status = 'cancelled', updated_at = now()
  where id = p_request_id and user_id = auth.uid() and status in ('open','reviewing');
  return found;
end;
$$;

create or replace function public.admin_list_user_data_deletion_requests()
returns table(id uuid, user_id uuid, display_name text, email text, data_categories text[], reason text, status text, created_at timestamptz)
language plpgsql security definer set search_path = ''
as $$
begin
  if coalesce(auth.jwt()->'app_metadata'->>'role','') not in ('admin','owner') then
    raise exception 'Administrator access required' using errcode = '42501';
  end if;
  return query
  select r.id, r.user_id, coalesce(p.display_name,'Member'), u.email,
         r.data_categories, r.reason, r.status, r.created_at
  from public.user_data_deletion_requests r
  left join public.profiles p on p.id = r.user_id
  left join auth.users u on u.id = r.user_id
  order by r.created_at desc limit 200;
end;
$$;

create or replace function public.admin_update_user_data_deletion_request(p_request_id uuid, p_status text)
returns boolean language plpgsql security definer set search_path = ''
as $$
begin
  if coalesce(auth.jwt()->'app_metadata'->>'role','') not in ('admin','owner') then
    raise exception 'Administrator access required' using errcode = '42501';
  end if;
  if p_status not in ('open','reviewing','completed','denied') then raise exception 'Invalid request status'; end if;
  update public.user_data_deletion_requests set status = p_status, updated_at = now() where id = p_request_id;
  return found;
end;
$$;

revoke all on function public.request_my_data_deletion(text[],text) from public, anon, authenticated;
revoke all on function public.get_my_data_deletion_requests() from public, anon, authenticated;
revoke all on function public.cancel_my_data_deletion_request(uuid) from public, anon, authenticated;
revoke all on function public.admin_list_user_data_deletion_requests() from public, anon, authenticated;
revoke all on function public.admin_update_user_data_deletion_request(uuid,text) from public, anon, authenticated;
grant execute on function public.request_my_data_deletion(text[],text) to authenticated;
grant execute on function public.get_my_data_deletion_requests() to authenticated;
grant execute on function public.cancel_my_data_deletion_request(uuid) to authenticated;
grant execute on function public.admin_list_user_data_deletion_requests() to authenticated;
grant execute on function public.admin_update_user_data_deletion_request(uuid,text) to authenticated;
