create or replace function public.ludo_roll_dice(p_room_id uuid)
returns integer language plpgsql security definer set search_path='' as $$
declare v_room public.ludo_rooms%rowtype;v_player public.ludo_room_players%rowtype;v_dice integer;v_next uuid;v_has_move boolean;
begin
 if auth.uid() is null then raise exception 'Please sign in';end if;
 select * into v_room from public.ludo_rooms r where r.id=p_room_id for update;
 if not found or v_room.status<>'playing' then raise exception 'Game is not active';end if;
 if v_room.current_turn_user_id<>auth.uid() then raise exception 'Wait for your turn';end if;
 if v_room.dice_value is not null then raise exception 'Move your token first';end if;
 select * into v_player from public.ludo_room_players p where p.room_id=p_room_id and p.user_id=auth.uid();
 if not found then raise exception 'You are not in this room';end if;
 v_dice:=1+floor(random()*6)::integer;
 select exists(select 1 from unnest(v_player.tokens) as u(pos) where (pos=-1 and v_dice=6) or (pos>=0 and pos<57 and pos+v_dice<=57)) into v_has_move;
 if not v_has_move then
  select p.user_id into v_next from public.ludo_room_players p where p.room_id=p_room_id and p.seat>(select me.seat from public.ludo_room_players me where me.room_id=p_room_id and me.user_id=auth.uid()) order by p.seat limit 1;
  if v_next is null then select p.user_id into v_next from public.ludo_room_players p where p.room_id=p_room_id order by p.seat limit 1;end if;
  update public.ludo_rooms set current_turn_user_id=v_next,dice_value=null,updated_at=now() where id=p_room_id;
 else update public.ludo_rooms set dice_value=v_dice,updated_at=now() where id=p_room_id;end if;
 return v_dice;
end $$;
revoke all on function public.ludo_roll_dice(uuid) from public,anon;
grant execute on function public.ludo_roll_dice(uuid) to authenticated;