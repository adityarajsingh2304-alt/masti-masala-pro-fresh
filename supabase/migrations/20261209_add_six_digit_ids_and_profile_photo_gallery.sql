-- Six-digit permanent member IDs, profile gallery, and owner registration directory.
begin;
alter table public.profiles alter column user_number restart with 100003;
update public.profiles set user_number = 100000 + user_number where user_number < 100000;
create unique index if not exists profiles_user_number_uidx on public.profiles(user_number);

create table if not exists public.profile_photos(
 id uuid primary key default gen_random_uuid(),
 user_id uuid not null references auth.users(id) on delete cascade,
 photo_path text not null,
 position smallint not null check(position between 1 and 8),
 created_at timestamptz not null default now(),
 unique(user_id,position),
 unique(user_id,photo_path)
);
alter table public.profile_photos enable row level security;
drop policy if exists "Profile photos are visible to signed-in members" on public.profile_photos;
create policy "Profile photos are visible to signed-in members" on public.profile_photos for select to authenticated using (true);
drop policy if exists "Members manage their own profile photos" on public.profile_photos;
create policy "Members manage their own profile photos" on public.profile_photos for all to authenticated using (auth.uid()=user_id) with check (auth.uid()=user_id);

create or replace function public.owner_user_directory()
returns table(user_id uuid,user_number bigint,email text,phone text,display_name text,region text,gender text,account_type text,created_at timestamptz,host_application_status text,host_verification_status text)
language plpgsql security definer set search_path=public,auth as $$
begin
 if not exists(select 1 from public.profiles p where p.id=auth.uid() and p.is_owner=true)
    and coalesce(auth.jwt()->'app_metadata'->>'role','') not in ('admin','owner') then
   raise exception 'Owner access required';
 end if;
 return query
 select p.id,p.user_number,u.email,u.phone,p.display_name,p.region,
        coalesce(u.raw_user_meta_data->>'gender',''),
        p.account_type,p.created_at,ha.application_status,ha.verification_status
 from public.profiles p join auth.users u on u.id=p.id
 left join public.host_applications ha on ha.user_id=p.id
 order by p.created_at desc limit 500;
end $$;
revoke all on function public.owner_user_directory() from public,anon;
grant execute on function public.owner_user_directory() to authenticated;
commit;