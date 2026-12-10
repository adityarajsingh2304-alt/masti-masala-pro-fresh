drop function if exists public.owner_user_directory();
create function public.owner_user_directory(p_limit integer default 100, p_offset integer default 0)
returns table(
 user_id uuid,
 user_number bigint,
 email text,
 phone text,
 display_name text,
 region text,
 gender text,
 account_type text,
 created_at timestamptz,
 host_application_status text,
 host_verification_status text,
 age_attested_18_plus boolean,
 last_sign_in_at timestamptz,
 email_confirmed_at timestamptz,
 phone_confirmed_at timestamptz,
 total_count bigint
)
language plpgsql
security definer
set search_path = public, auth
as $function$
begin
 if not exists(select 1 from public.profiles p where p.id=auth.uid() and p.is_owner=true)
    and coalesce(auth.jwt()->'app_metadata'->>'role','') not in ('admin','owner') then
   raise exception 'Owner access required';
 end if;
 if p_limit is null or p_limit < 1 or p_limit > 100 then
   raise exception 'Page size must be between 1 and 100';
 end if;
 if p_offset is null or p_offset < 0 then
   raise exception 'Offset must be zero or greater';
 end if;
 return query
 with base as (
   select p.id,p.user_number,u.email,u.phone,p.display_name,p.region,
          coalesce(u.raw_user_meta_data->>'gender','') as gender,
          p.account_type,p.created_at,ha.application_status,ha.verification_status,
          coalesce(ha.age_attested_18_plus,false) as age_attested_18_plus,
          u.last_sign_in_at,u.email_confirmed_at,u.phone_confirmed_at
   from public.profiles p
   join auth.users u on u.id=p.id
   left join public.host_applications ha on ha.user_id=p.id
 )
 select b.id,b.user_number,b.email,b.phone,b.display_name,b.region,b.gender,
        b.account_type,b.created_at,b.application_status,b.verification_status,
        b.age_attested_18_plus,b.last_sign_in_at,b.email_confirmed_at,b.phone_confirmed_at,
        (select count(*) from base)
 from base b
 order by b.created_at desc
 limit p_limit offset p_offset;
end
$function$;
revoke all on function public.owner_user_directory(integer,integer) from public, anon;
grant execute on function public.owner_user_directory(integer,integer) to authenticated, service_role;
