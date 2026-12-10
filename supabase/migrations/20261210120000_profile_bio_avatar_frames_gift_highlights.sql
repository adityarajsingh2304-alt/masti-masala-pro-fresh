-- Public-safe aggregate gift highlights and editable profile bio/avatar frame.
begin;
alter table public.profiles
  add column if not exists bio text not null default '',
  add column if not exists avatar_frame text not null default 'none';

alter table public.profiles
  drop constraint if exists profiles_bio_length_check,
  drop constraint if exists profiles_avatar_frame_check;
alter table public.profiles
  add constraint profiles_bio_length_check check (char_length(bio) <= 300),
  add constraint profiles_avatar_frame_check
    check (avatar_frame in ('none','gold','diamond','royal','neon','floral','vip','svip'));

create or replace function public.get_profile_gift_highlights(p_profile_user_id uuid)
returns jsonb
language plpgsql
stable
security definer
set search_path = ''
as $$
declare
  v_gender text;
  v_total bigint := 0;
  v_top jsonb := '[]'::jsonb;
begin
  if auth.uid() is null then
    raise exception 'Authentication required';
  end if;

  select lower(coalesce(u.raw_user_meta_data->>'gender',''))
    into v_gender
  from auth.users u
  where u.id = p_profile_user_id;

  if v_gender not in ('female','male') then
    return jsonb_build_object('profile_gender',v_gender,'total_gems',0,'top_idols','[]'::jsonb);
  end if;

  with gift_events as (
    select e.sender_user_id as sender_id, e.host_user_id as receiver_id,
           e.gems_spent::bigint as gems
    from public.live_gift_events e
    where e.sender_user_id is not null and e.host_user_id is not null
    union all
    select e.sender_user_id, e.creator_user_id, e.gems_spent::bigint
    from public.party_room_gift_events e
    where e.sender_user_id is not null and e.creator_user_id is not null
  )
  select coalesce(sum(g.gems),0)::bigint into v_total
  from gift_events g
  where (v_gender='female' and g.receiver_id=p_profile_user_id)
     or (v_gender='male' and g.sender_id=p_profile_user_id);

  with gift_events as (
    select e.sender_user_id as sender_id, e.host_user_id as receiver_id,
           e.gems_spent::bigint as gems
    from public.live_gift_events e
    union all
    select e.sender_user_id, e.creator_user_id, e.gems_spent::bigint
    from public.party_room_gift_events e
  ),
  ranked as (
    select case when v_gender='female' then g.sender_id else g.receiver_id end as idol_id,
           sum(g.gems)::bigint as gems
    from gift_events g
    join auth.users idol on idol.id =
      case when v_gender='female' then g.sender_id else g.receiver_id end
    where (v_gender='female' and g.receiver_id=p_profile_user_id
           and lower(coalesce(idol.raw_user_meta_data->>'gender',''))='male')
       or (v_gender='male' and g.sender_id=p_profile_user_id
           and lower(coalesce(idol.raw_user_meta_data->>'gender',''))='female')
    group by 1
    order by sum(g.gems) desc
    limit 5
  )
  select coalesce(jsonb_agg(jsonb_build_object(
    'display_name',coalesce(p.display_name,'Member'),
    'user_number',p.user_number,
    'avatar_url',p.avatar_url,
    'gems',r.gems
  ) order by r.gems desc),'[]'::jsonb)
  into v_top
  from ranked r
  join public.profiles p on p.id=r.idol_id;

  return jsonb_build_object(
    'profile_gender',v_gender,
    'total_gems',v_total,
    'top_idols',v_top
  );
end;
$$;

revoke all on function public.get_profile_gift_highlights(uuid) from public, anon;
grant execute on function public.get_profile_gift_highlights(uuid) to authenticated;
commit;
