create table if not exists public.daily_lucky_spin_claims (
 id uuid primary key default gen_random_uuid(),
 user_id uuid not null references auth.users(id) on delete cascade,
 spin_date date not null default (timezone('utc',now())::date),
 roll integer not null check (roll between 0 and 9999),
 reward_gems integer not null check (reward_gems in (20,30,50,75,100,200)),
 created_at timestamptz not null default now(),
 constraint daily_lucky_spin_user_date_key unique(user_id,spin_date)
);
alter table public.daily_lucky_spin_claims enable row level security;
revoke all on public.daily_lucky_spin_claims from public,anon,authenticated;
create or replace function public.get_my_lucky_spin_status()
returns table(spun_today boolean,last_reward_gems integer,last_spin_date date,next_spin_at timestamptz)
language plpgsql security definer set search_path=''
as $$
declare v_user uuid:=auth.uid(); v_today date:=(timezone('utc',now()))::date;
begin
 if v_user is null then raise exception 'Authentication required' using errcode='28000'; end if;
 return query
 select exists(select 1 from public.daily_lucky_spin_claims s where s.user_id=v_user and s.spin_date=v_today),
  (select s.reward_gems from public.daily_lucky_spin_claims s where s.user_id=v_user order by s.spin_date desc limit 1),
  (select max(s.spin_date) from public.daily_lucky_spin_claims s where s.user_id=v_user),
  (date_trunc('day',now() at time zone 'utc')+interval '1 day') at time zone 'utc';
end; $$;
create or replace function public.spin_daily_lucky_gift()
returns table(spun boolean,reward_gems integer,wallet_balance bigint,owner_unlimited boolean,next_spin_at timestamptz)
language plpgsql security definer set search_path=''
as $$
declare
 v_user uuid:=auth.uid(); v_today date:=(timezone('utc',now()))::date;
 v_bytes bytea; v_roll integer; v_reward integer; v_owner boolean:=false;
 v_inserted uuid; v_balance bigint:=0;
begin
 if v_user is null then raise exception 'Authentication required' using errcode='28000'; end if;
 select coalesce(p.is_owner,false) into v_owner from public.profiles p where p.id=v_user;
 if not found then raise exception 'Profile not found'; end if;
 v_bytes:=extensions.gen_random_bytes(4);
 v_roll:=mod((get_byte(v_bytes,0)::bigint*16777216)+(get_byte(v_bytes,1)::bigint*65536)+(get_byte(v_bytes,2)::bigint*256)+get_byte(v_bytes,3)::bigint,10000)::integer;
 v_reward:=case when v_roll<4000 then 20 when v_roll<7000 then 30 when v_roll<8500 then 50 when v_roll<9500 then 75 when v_roll<9900 then 100 else 200 end;
 insert into public.daily_lucky_spin_claims(user_id,spin_date,roll,reward_gems)
 values(v_user,v_today,v_roll,v_reward)
 on conflict(user_id,spin_date) do nothing returning id into v_inserted;
 if v_inserted is null then
  select s.reward_gems into v_reward from public.daily_lucky_spin_claims s where s.user_id=v_user and s.spin_date=v_today;
  select coalesce(w.balance_gems,0) into v_balance from public.gem_wallets w where w.user_id=v_user;
  return query select false,v_reward,coalesce(v_balance,0),v_owner,(date_trunc('day',now() at time zone 'utc')+interval '1 day') at time zone 'utc'; return;
 end if;
 if not v_owner then
  insert into public.gem_wallets(user_id,balance_gems) values(v_user,v_reward)
  on conflict(user_id) do update set balance_gems=public.gem_wallets.balance_gems+excluded.balance_gems,updated_at=now();
  insert into public.gem_wallet_transactions(user_id,amount_gems,transaction_type) values(v_user,v_reward,'adjustment');
 end if;
 select coalesce(w.balance_gems,0) into v_balance from public.gem_wallets w where w.user_id=v_user;
 return query select true,v_reward,coalesce(v_balance,0),v_owner,(date_trunc('day',now() at time zone 'utc')+interval '1 day') at time zone 'utc';
end; $$;
revoke all on function public.get_my_lucky_spin_status() from public,anon,authenticated;
revoke all on function public.spin_daily_lucky_gift() from public,anon,authenticated;
grant execute on function public.get_my_lucky_spin_status() to authenticated;
grant execute on function public.spin_daily_lucky_gift() to authenticated;