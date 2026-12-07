-- One free server-authoritative treasure claim per UTC day.
create table if not exists public.daily_treasure_claims (
 id uuid primary key default gen_random_uuid(),
 user_id uuid not null references auth.users(id) on delete restrict,
 treasure_date date not null default (timezone('utc', now()))::date,
 roll integer not null check (roll between 1 and 10000),
 reward_gems integer not null check (reward_gems > 0),
 created_at timestamptz not null default now(),
 unique(user_id, treasure_date)
);
alter table public.daily_treasure_claims enable row level security;
revoke all on public.daily_treasure_claims from anon, authenticated;
create or replace function public.get_my_daily_treasure_status()
returns table(opened_today boolean, last_reward_gems integer)
language sql security definer set search_path = public, auth
as $$
 select exists(select 1 from public.daily_treasure_claims t where t.user_id=auth.uid() and t.treasure_date=(timezone('utc',now()))::date),
 (select t.reward_gems from public.daily_treasure_claims t where t.user_id=auth.uid() and t.treasure_date=(timezone('utc',now()))::date limit 1);
$$;
create or replace function public.open_daily_treasure()
returns table(opened boolean, reward_gems integer)
language plpgsql security definer set search_path = public, auth, extensions
as $$
declare v_user uuid:=auth.uid(); v_roll integer; v_reward integer; v_existing integer;
begin
 if v_user is null then raise exception 'Please sign in to open your treasure.'; end if;
 if exists(select 1 from public.daily_treasure_claims where user_id=v_user and treasure_date=(timezone('utc',now()))::date) then
   select t.reward_gems into v_existing from public.daily_treasure_claims t where t.user_id=v_user and t.treasure_date=(timezone('utc',now()))::date;
   return query select false,v_existing; return;
 end if;
 v_roll:=floor(random()*10000)::integer+1;
 v_reward:=case when v_roll<=100 then 200 when v_roll<=600 then 100 when v_roll<=2100 then 50 when v_roll<=5100 then 30 else 20 end;
 insert into public.daily_treasure_claims(user_id,treasure_date,roll,reward_gems)
 values(v_user,(timezone('utc',now()))::date,v_roll,v_reward)
 on conflict(user_id,treasure_date) do nothing;
 if not found then
   select t.reward_gems into v_existing from public.daily_treasure_claims t where t.user_id=v_user and t.treasure_date=(timezone('utc',now()))::date;
   return query select false,v_existing; return;
 end if;
 insert into public.gem_wallets(user_id,balance_gems) values(v_user,v_reward)
 on conflict(user_id) do update set balance_gems=public.gem_wallets.balance_gems+excluded.balance_gems,updated_at=now();
 insert into public.gem_wallet_transactions(user_id,amount_gems,transaction_type) values(v_user,v_reward,'adjustment');
 return query select true,v_reward;
end;
$$;
revoke all on function public.get_my_daily_treasure_status() from public, anon;
revoke all on function public.open_daily_treasure() from public, anon;
grant execute on function public.get_my_daily_treasure_status() to authenticated;
grant execute on function public.open_daily_treasure() to authenticated;
