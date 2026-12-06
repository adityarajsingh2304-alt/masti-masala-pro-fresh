create table if not exists public.party_room_gift_events(
 id uuid primary key default gen_random_uuid(),room_id uuid not null references public.party_rooms(id) on delete restrict,
 sender_user_id uuid not null references auth.users(id) on delete restrict,creator_user_id uuid not null references auth.users(id) on delete restrict,
 gift_id text not null references public.gift_catalog(id) on delete restrict,gems_spent bigint not null check(gems_spent>0),
 spend_transaction_id uuid not null unique,idempotency_key text not null,created_at timestamptz not null default now(),
 unique(sender_user_id,idempotency_key));
create table if not exists public.party_room_gift_earnings_ledger(
 id uuid primary key default gen_random_uuid(),event_id uuid not null unique references public.party_room_gift_events(id) on delete restrict,
 host_user_id uuid not null references auth.users(id) on delete restrict,sender_user_id uuid not null references auth.users(id) on delete restrict,
 gross_gems bigint not null check(gross_gems>0),host_gems bigint not null check(host_gems>=0),platform_gems bigint not null check(platform_gems>=0),
 created_at timestamptz not null default now(),check(host_gems+platform_gems=gross_gems),check(host_gems*100=gross_gems*60),check(platform_gems*100=gross_gems*40));
create index if not exists party_room_gift_earnings_host_created_idx on public.party_room_gift_earnings_ledger(host_user_id,created_at desc);
alter table public.party_room_gift_events enable row level security;
alter table public.party_room_gift_earnings_ledger enable row level security;
revoke all on public.party_room_gift_events,public.party_room_gift_earnings_ledger from anon,authenticated;
grant select on public.party_room_gift_events to authenticated;
grant select on public.party_room_gift_earnings_ledger to authenticated;
create policy "Party gift participants read events" on public.party_room_gift_events for select to authenticated using(sender_user_id=auth.uid() or creator_user_id=auth.uid());
create policy "Party hosts and admins read earnings" on public.party_room_gift_earnings_ledger for select to authenticated using(host_user_id=auth.uid() or coalesce((auth.jwt()->'app_metadata'->>'role') in ('admin','owner'),false));
create or replace function public.send_party_room_gift(p_room_id uuid,p_gift_id text,p_idempotency_key text)
returns table(event_id uuid,gift_name text,gift_emoji text,gems_spent bigint,sender_balance bigint,host_gems bigint,platform_gems bigint)
language plpgsql security definer set search_path='' as $$
declare v_user uuid:=auth.uid(); v_room public.party_rooms%rowtype; v_gift public.gift_catalog%rowtype; v_spend record; v_event public.party_room_gift_events%rowtype; v_balance bigint; v_host_gems bigint; v_platform_gems bigint;
begin
 if v_user is null then raise exception 'Authentication required'; end if;
 if p_room_id is null or p_gift_id is null or p_idempotency_key is null or length(p_idempotency_key)<12 or length(p_idempotency_key)>128 then raise exception 'Invalid party gift request'; end if;
 select * into v_room from public.party_rooms where id=p_room_id and status='open' for share;
 if not found then raise exception 'Party room is closed'; end if;
 if v_room.creator_user_id=v_user then raise exception 'You cannot send a gift to your own party room'; end if;
 select * into v_gift from public.gift_catalog where id=p_gift_id and is_active=true;
 if not found then raise exception 'Gift is unavailable'; end if;
 select * into v_spend from public.spend_gems_with_level('normal_gift',v_gift.gem_cost,p_idempotency_key);
 select * into v_event from public.party_room_gift_events where spend_transaction_id=v_spend.transaction_id;
 if not found then insert into public.party_room_gift_events(room_id,sender_user_id,creator_user_id,gift_id,gems_spent,spend_transaction_id,idempotency_key)
 values(v_room.id,v_user,v_room.creator_user_id,v_gift.id,v_gift.gem_cost,v_spend.transaction_id,p_idempotency_key) returning * into v_event; end if;
 v_host_gems:=(v_event.gems_spent*60)/100; v_platform_gems:=(v_event.gems_spent*40)/100;
 if v_host_gems+v_platform_gems<>v_event.gems_spent then raise exception 'Gift amount cannot be split exactly 60/40'; end if;
 insert into public.party_room_gift_earnings_ledger(event_id,host_user_id,sender_user_id,gross_gems,host_gems,platform_gems)
 values(v_event.id,v_event.creator_user_id,v_event.sender_user_id,v_event.gems_spent,v_host_gems,v_platform_gems) on conflict(event_id) do nothing;
 select coalesce(balance_gems,0) into v_balance from public.gem_wallets where user_id=v_user;
 return query select v_event.id,v_gift.name,v_gift.emoji,v_event.gems_spent,coalesce(v_balance,0),v_host_gems,v_platform_gems;
end; $$;
revoke all on function public.send_party_room_gift(uuid,text,text) from public,anon;
grant execute on function public.send_party_room_gift(uuid,text,text) to authenticated;