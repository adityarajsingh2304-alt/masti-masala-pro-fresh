create or replace function public.enforce_gift_blocklist()
returns trigger language plpgsql security definer set search_path='' as $$
declare v_sender uuid; v_recipient uuid;
begin
 if tg_table_name='live_gift_events' then v_sender:=new.sender_user_id; v_recipient:=new.host_user_id;
 elsif tg_table_name='party_room_gift_events' then v_sender:=new.sender_user_id; v_recipient:=new.creator_user_id;
 else raise exception 'Unsupported gift event table'; end if;
 if exists(select 1 from public.user_blocks b where (b.blocker_user_id=v_sender and b.blocked_user_id=v_recipient) or (b.blocker_user_id=v_recipient and b.blocked_user_id=v_sender)) then
  raise exception 'Gift unavailable because one account has blocked the other';
 end if;
 return new;
end; $$;
revoke all on function public.enforce_gift_blocklist() from public,anon,authenticated;
drop trigger if exists enforce_live_gift_blocklist on public.live_gift_events;
create trigger enforce_live_gift_blocklist before insert on public.live_gift_events for each row execute function public.enforce_gift_blocklist();
drop trigger if exists enforce_party_gift_blocklist on public.party_room_gift_events;
create trigger enforce_party_gift_blocklist before insert on public.party_room_gift_events for each row execute function public.enforce_gift_blocklist();