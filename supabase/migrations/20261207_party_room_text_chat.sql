create table if not exists public.party_room_messages (
  id uuid primary key default gen_random_uuid(),
  room_id uuid not null references public.party_rooms(id) on delete cascade,
  sender_user_id uuid not null references auth.users(id) on delete cascade,
  message text not null check (char_length(message) between 1 and 300),
  created_at timestamptz not null default now()
);
create index if not exists party_room_messages_room_created_idx on public.party_room_messages(room_id,created_at desc);
alter table public.party_room_messages enable row level security;
revoke all on public.party_room_messages from anon, authenticated;
grant select,insert on public.party_room_messages to service_role;
create or replace function public.party_get_messages(p_room_id uuid)
returns table(id uuid,sender_user_id uuid,display_name text,message text,created_at timestamptz)
language plpgsql security definer set search_path=public,pg_temp as $$
begin
 if auth.uid() is null then raise exception 'Sign in required'; end if;
 if not exists(select 1 from public.party_rooms r where r.id=p_room_id and r.status='open') then raise exception 'Party room is closed or unavailable'; end if;
 return query select m.id,m.sender_user_id,coalesce(p.display_name,'Member'),m.message,m.created_at
 from public.party_room_messages m left join public.profiles p on p.id=m.sender_user_id
 where m.room_id=p_room_id order by m.created_at desc limit 60;
end; $$;
create or replace function public.party_send_message(p_room_id uuid,p_message text)
returns uuid language plpgsql security definer set search_path=public,pg_temp as $$
declare v_id uuid; v_message text;
begin
 if auth.uid() is null then raise exception 'Sign in required'; end if;
 v_message:=btrim(coalesce(p_message,''));
 if char_length(v_message)<1 or char_length(v_message)>300 then raise exception 'Message must be between 1 and 300 characters'; end if;
 if not exists(select 1 from public.party_rooms r where r.id=p_room_id and r.status='open') then raise exception 'Party room is closed or unavailable'; end if;
 insert into public.party_room_messages(room_id,sender_user_id,message) values(p_room_id,auth.uid(),v_message) returning id into v_id;
 return v_id;
end; $$;
revoke all on function public.party_get_messages(uuid) from public,anon;
revoke all on function public.party_send_message(uuid,text) from public,anon;
grant execute on function public.party_get_messages(uuid) to authenticated;
grant execute on function public.party_send_message(uuid,text) to authenticated;