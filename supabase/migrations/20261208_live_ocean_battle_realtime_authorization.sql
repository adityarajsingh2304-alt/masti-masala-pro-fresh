create schema if not exists private;
revoke all on schema private from public, anon;
grant usage on schema private to authenticated;

create or replace function private.can_access_live_game_topic()
returns boolean
language plpgsql
stable
security definer
set search_path = ''
as $$
declare
  v_room_id uuid;
  v_user_id uuid := auth.uid();
begin
  if v_user_id is null then return false; end if;
  begin
    v_room_id := substring(realtime.topic() from '^live-game:([0-9a-fA-F-]{36})$')::uuid;
  exception when others then
    return false;
  end;
  if v_room_id is null then return false; end if;
  return exists (
    select 1 from public.public_live_rooms r
    where r.id = v_room_id and r.status = 'live'
      and (r.host_user_id = v_user_id or exists (
        select 1 from public.live_viewers v
        where v.live_room_id = r.id and v.viewer_user_id = v_user_id
          and v.last_seen_at > now() - interval '45 seconds'
      ))
  );
end;
$$;

revoke all on function private.can_access_live_game_topic() from public, anon;
grant execute on function private.can_access_live_game_topic() to authenticated;

drop policy if exists "live_game_members_can_receive" on realtime.messages;
create policy "live_game_members_can_receive" on realtime.messages
for select to authenticated
using (extension = 'broadcast' and private.can_access_live_game_topic());

drop policy if exists "live_game_members_can_send" on realtime.messages;
create policy "live_game_members_can_send" on realtime.messages
for insert to authenticated
with check (extension = 'broadcast' and private.can_access_live_game_topic());