create table if not exists public.ludo_rooms (
 id uuid primary key default gen_random_uuid(), room_code text not null unique,
 created_by uuid not null references auth.users(id) on delete cascade,
 status text not null default 'waiting' check(status in ('waiting','playing','finished')),
 max_players integer not null default 2 check(max_players in (2,4)),
 current_turn_user_id uuid references auth.users(id) on delete set null,
 dice_value integer check(dice_value between 1 and 6),
 winner_user_id uuid references auth.users(id) on delete set null,
 created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);
create table if not exists public.ludo_room_players (
 room_id uuid not null references public.ludo_rooms(id) on delete cascade,
 user_id uuid not null references auth.users(id) on delete cascade,
 display_name text not null default 'Player', seat integer not null check(seat between 0 and 3),
 tokens integer[] not null default array[-1,-1,-1,-1], joined_at timestamptz not null default now(),
 primary key(room_id,user_id), unique(room_id,seat), check(array_length(tokens,1)=4)
);
create index if not exists ludo_rooms_code_status_idx on public.ludo_rooms(room_code,status);
create index if not exists ludo_players_user_idx on public.ludo_room_players(user_id,joined_at desc);
alter table public.ludo_rooms enable row level security;
alter table public.ludo_room_players enable row level security;
create or replace function private.ludo_is_room_member(p_room_id uuid)
returns boolean language sql stable security definer set search_path='' as $
 select auth.uid() is not null and exists(select 1 from public.ludo_room_players p where p.room_id=p_room_id and p.user_id=auth.uid());
$;
revoke all on function private.ludo_is_room_member(uuid) from public,anon;
grant usage on schema private to authenticated;
grant execute on function private.ludo_is_room_member(uuid) to authenticated;
drop policy if exists ludo_room_members_read on public.ludo_rooms;
create policy ludo_room_members_read on public.ludo_rooms for select to authenticated using(private.ludo_is_room_member(id));
drop policy if exists ludo_player_members_read on public.ludo_room_players;
create policy ludo_player_members_read on public.ludo_room_players for select to authenticated using(private.ludo_is_room_member(room_id));
grant select on public.ludo_rooms,public.ludo_room_players to authenticated;
revoke insert,update,delete on public.ludo_rooms,public.ludo_room_players from anon,authenticated;
create or replace function public.ludo_create_room(p_display_name text default 'Player',p_max_players integer default 2) returns table(room_id uuid,room_code text) language plpgsql security definer set search_path='' as $$
declare v_user uuid:=auth.uid();v_room uuid;v_code text;
begin if v_user is null then raise exception 'Please sign in to play Ludo';end if;if p_max_players not in (2,4) then raise exception 'Choose 2 or 4 players';end if;v_code:=upper(substr(md5(random()::text||clock_timestamp()::text||v_user::text),1,6));insert into public.ludo_rooms(room_code,created_by,max_players) values(v_code,v_user,p_max_players) returning id into v_room;insert into public.ludo_room_players(room_id,user_id,display_name,seat) values(v_room,v_user,left(coalesce(nullif(trim(p_display_name),''),'Player'),30),0);return query select v_room,v_code;end $$;
create or replace function public.ludo_join_room(p_room_code text,p_display_name text default 'Player') returns uuid language plpgsql security definer set search_path='' as $$
declare v_user uuid:=auth.uid();v_room public.ludo_rooms%rowtype;v_count integer;v_seat integer;
begin if v_user is null then raise exception 'Please sign in to play Ludo';end if;select * into v_room from public.ludo_rooms r where r.room_code=upper(trim(p_room_code)) for update;if not found then raise exception 'Room code not found';end if;if v_room.status<>'waiting' then raise exception 'This room has already started';end if;if exists(select 1 from public.ludo_room_players p where p.room_id=v_room.id and p.user_id=v_user) then return v_room.id;end if;select count(*) into v_count from public.ludo_room_players p where p.room_id=v_room.id;if v_count>=v_room.max_players then raise exception 'Room is full';end if;select coalesce(max(p.seat),-1)+1 into v_seat from public.ludo_room_players p where p.room_id=v_room.id;insert into public.ludo_room_players(room_id,user_id,display_name,seat) values(v_room.id,v_user,left(coalesce(nullif(trim(p_display_name),''),'Player'),30),v_seat);v_count:=v_count+1;if v_count=v_room.max_players then update public.ludo_rooms set status='playing',current_turn_user_id=created_by,updated_at=now() where id=v_room.id;end if;return v_room.id;end $$;
create or replace function public.ludo_roll_dice(p_room_id uuid) returns integer language plpgsql security definer set search_path='' as $$
declare v_room public.ludo_rooms%rowtype;v_dice integer;
begin if auth.uid() is null then raise exception 'Please sign in';end if;select * into v_room from public.ludo_rooms r where r.id=p_room_id for update;if not found or v_room.status<>'playing' then raise exception 'Game is not active';end if;if v_room.current_turn_user_id<>auth.uid() then raise exception 'Wait for your turn';end if;if v_room.dice_value is not null then raise exception 'Move your token first';end if;if not exists(select 1 from public.ludo_room_players p where p.room_id=p_room_id and p.user_id=auth.uid()) then raise exception 'You are not in this room';end if;v_dice:=1+floor(random()*6)::integer;update public.ludo_rooms set dice_value=v_dice,updated_at=now() where id=p_room_id;return v_dice;end $$;
create or replace function public.ludo_move_piece(p_room_id uuid,p_piece_index integer) returns jsonb language plpgsql security definer set search_path='' as $$
declare v_room public.ludo_rooms%rowtype;v_player public.ludo_room_players%rowtype;v_tokens integer[];v_pos integer;v_next uuid;v_won boolean:=false;v_dice integer;
begin if auth.uid() is null then raise exception 'Please sign in';end if;if p_piece_index<0 or p_piece_index>3 then raise exception 'Invalid token';end if;select * into v_room from public.ludo_rooms r where r.id=p_room_id for update;if not found or v_room.status<>'playing' then raise exception 'Game is not active';end if;if v_room.current_turn_user_id<>auth.uid() then raise exception 'Wait for your turn';end if;if v_room.dice_value is null then raise exception 'Roll the dice first';end if;select * into v_player from public.ludo_room_players p where p.room_id=p_room_id and p.user_id=auth.uid() for update;if not found then raise exception 'You are not in this room';end if;v_tokens:=v_player.tokens;v_pos:=v_tokens[p_piece_index+1];v_dice:=v_room.dice_value;if v_pos=-1 then if v_dice<>6 then raise exception 'You need a 6 to bring this token out';end if;v_pos:=0;else if v_pos+v_dice>57 then raise exception 'You need an exact roll to reach home';end if;v_pos:=v_pos+v_dice;end if;v_tokens[p_piece_index+1]:=v_pos;update public.ludo_room_players set tokens=v_tokens where room_id=p_room_id and user_id=auth.uid();v_won:=v_tokens[1]=57 and v_tokens[2]=57 and v_tokens[3]=57 and v_tokens[4]=57;if v_won then update public.ludo_rooms set status='finished',winner_user_id=auth.uid(),dice_value=null,updated_at=now() where id=p_room_id;else if v_dice=6 then v_next:=auth.uid();else select p.user_id into v_next from public.ludo_room_players p where p.room_id=p_room_id and p.seat>(select me.seat from public.ludo_room_players me where me.room_id=p_room_id and me.user_id=auth.uid()) order by p.seat limit 1;if v_next is null then select p.user_id into v_next from public.ludo_room_players p where p.room_id=p_room_id order by p.seat limit 1;end if;end if;update public.ludo_rooms set current_turn_user_id=v_next,dice_value=null,updated_at=now() where id=p_room_id;end if;return jsonb_build_object('tokens',v_tokens,'winner',v_won,'next_user_id',case when v_won then auth.uid() else v_next end,'dice',v_dice);end $$;
revoke all on function public.ludo_create_room(text,integer) from public,anon;
revoke all on function public.ludo_join_room(text,text) from public,anon;
revoke all on function public.ludo_roll_dice(uuid) from public,anon;
revoke all on function public.ludo_move_piece(uuid,integer) from public,anon;
grant execute on function public.ludo_create_room(text,integer) to authenticated;
grant execute on function public.ludo_join_room(text,text) to authenticated;
grant execute on function public.ludo_roll_dice(uuid) to authenticated;
grant execute on function public.ludo_move_piece(uuid,integer) to authenticated;
do $$ begin if exists(select 1 from pg_publication where pubname='supabase_realtime') then if not exists(select 1 from pg_publication_tables where pubname='supabase_realtime' and schemaname='public' and tablename='ludo_rooms') then alter publication supabase_realtime add table public.ludo_rooms;end if;if not exists(select 1 from pg_publication_tables where pubname='supabase_realtime' and schemaname='public' and tablename='ludo_room_players') then alter publication supabase_realtime add table public.ludo_room_players;end if;end if;end $$;