create or replace function public.ludo_move_piece(p_room_id uuid,p_piece_index integer)
returns jsonb language plpgsql security definer set search_path='' as $$
declare v_room public.ludo_rooms%rowtype;v_player public.ludo_room_players%rowtype;v_other public.ludo_room_players%rowtype;v_tokens integer[];v_other_tokens integer[];v_pos integer;v_next uuid;v_won boolean:=false;v_dice integer;v_path_index integer;v_captured boolean:=false;v_safe boolean:=false;v_i integer;
begin
 if auth.uid() is null then raise exception 'Please sign in';end if;
 if p_piece_index<0 or p_piece_index>3 then raise exception 'Invalid token';end if;
 select * into v_room from public.ludo_rooms r where r.id=p_room_id for update;
 if not found or v_room.status<>'playing' then raise exception 'Game is not active';end if;
 if v_room.current_turn_user_id<>auth.uid() then raise exception 'Wait for your turn';end if;
 if v_room.dice_value is null then raise exception 'Roll the dice first';end if;
 select * into v_player from public.ludo_room_players p where p.room_id=p_room_id and p.user_id=auth.uid() for update;
 if not found then raise exception 'You are not in this room';end if;
 v_tokens:=v_player.tokens;v_pos:=v_tokens[p_piece_index+1];v_dice:=v_room.dice_value;
 if v_pos=-1 then if v_dice<>6 then raise exception 'You need a 6 to bring this token out';end if;v_pos:=0;else if v_pos+v_dice>57 then raise exception 'You need an exact roll to reach home';end if;v_pos:=v_pos+v_dice;end if;
 v_tokens[p_piece_index+1]:=v_pos;update public.ludo_room_players set tokens=v_tokens where room_id=p_room_id and user_id=auth.uid();
 if v_pos>=0 and v_pos<51 then
  v_path_index:=(v_player.seat*13+v_pos)%52;v_safe:=v_path_index=any(array[0,8,13,21,26,34,39,47]);
  if not v_safe then
   for v_other in select * from public.ludo_room_players p where p.room_id=p_room_id and p.user_id<>auth.uid() for update loop
    v_other_tokens:=v_other.tokens;
    for v_i in 1..4 loop
     if v_other_tokens[v_i]>=0 and v_other_tokens[v_i]<51 and ((v_other.seat*13+v_other_tokens[v_i])%52)=v_path_index then v_other_tokens[v_i]:=-1;v_captured:=true;end if;
    end loop;
    if v_other_tokens is distinct from v_other.tokens then update public.ludo_room_players set tokens=v_other_tokens where room_id=p_room_id and user_id=v_other.user_id;end if;
   end loop;
  end if;
 end if;
 v_won:=v_tokens[1]=57 and v_tokens[2]=57 and v_tokens[3]=57 and v_tokens[4]=57;
 if v_won then update public.ludo_rooms set status='finished',winner_user_id=auth.uid(),dice_value=null,updated_at=now() where id=p_room_id;
 else
  if v_dice=6 or v_captured then v_next:=auth.uid();else
   select p.user_id into v_next from public.ludo_room_players p where p.room_id=p_room_id and p.seat>(select me.seat from public.ludo_room_players me where me.room_id=p_room_id and me.user_id=auth.uid()) order by p.seat limit 1;
   if v_next is null then select p.user_id into v_next from public.ludo_room_players p where p.room_id=p_room_id order by p.seat limit 1;end if;
  end if;
  update public.ludo_rooms set current_turn_user_id=v_next,dice_value=null,updated_at=now() where id=p_room_id;
 end if;
 return jsonb_build_object('tokens',v_tokens,'winner',v_won,'captured',v_captured,'next_user_id',case when v_won then auth.uid() else v_next end,'dice',v_dice);
end $$;
revoke all on function public.ludo_move_piece(uuid,integer) from public,anon;
grant execute on function public.ludo_move_piece(uuid,integer) to authenticated;