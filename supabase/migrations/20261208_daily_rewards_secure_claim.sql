create table if not exists public.daily_reward_claims (
 id uuid primary key default gen_random_uuid(),
 user_id uuid not null references auth.users(id) on delete cascade,
 reward_date date not null default (timezone('utc',now())::date),
 streak_day integer not null check (streak_day between 1 and 7),
 reward_gems bigint not null check (reward_gems between 0 and 1000),
 created_at timestamptz not null default now(),
 constraint daily_reward_claims_user_date_key unique(user_id,reward_date)
);
alter table public.daily_reward_claims enable row level security;
revoke all on public.daily_reward_claims from anon,authenticated;
revoke all on public.daily_reward_claims from public;
create or replace function public.get_my_daily_reward_status()
returns table(claimed_today boolean,current_streak integer,next_reward_gems integer,last_claim_date date)
language plpgsql security definer set search_path=''
as $$
declare v_user uuid:=auth.uid(); v_last date; v_streak integer:=0; v_claimed boolean:=false;
begin
 if v_user is null then raise exception 'Authentication required' using errcode='28000'; end if;
 select max(reward_date) into v_last from public.daily_reward_claims where user_id=v_user;
 select exists(select 1 from public.daily_reward_claims where user_id=v_user and reward_date=(timezone('utc',now())::date)) into v_claimed;
 if v_last=(timezone('utc',now())::date) then
   select streak_day into v_streak from public.daily_reward_claims where user_id=v_user and reward_date=v_last;
 elsif v_last=(timezone('utc',now())::date-1) then
   select streak_day into v_streak from public.daily_reward_claims where user_id=v_user and reward_date=v_last;
 end if;
 return query select v_claimed,v_streak, (array[50,75,100,125,150,200,300])[(case when v_streak>=7 then 1 else v_streak+1 end)]::integer,v_last;
end; $$;
create or replace function public.claim_daily_reward()
returns table(claimed boolean,streak_day integer,reward_gems bigint,wallet_balance bigint,owner_unlimited boolean,next_claim_at timestamptz)
language plpgsql security definer set search_path=''
as $$
declare
 v_user uuid:=auth.uid(); v_today date:=timezone('utc',now())::date; v_last date;
 v_streak integer:=1; v_reward bigint; v_owner boolean:=false; v_balance bigint:=0;
 v_inserted uuid;
begin
 if v_user is null then raise exception 'Authentication required' using errcode='28000'; end if;
 select coalesce(p.is_owner,false) into v_owner from public.profiles p where p.id=v_user;
 if not found then raise exception 'Profile not found'; end if;
 select max(reward_date) into v_last from public.daily_reward_claims where user_id=v_user;
 if v_last=v_today then
   return query select false,c.streak_day,c.reward_gems,coalesce(w.balance_gems,0),v_owner,(date_trunc('day',now() at time zone 'utc')+interval '1 day') at time zone 'utc'
   from public.daily_reward_claims c left join public.gem_wallets w on w.user_id=v_user where c.user_id=v_user and c.reward_date=v_today;
   return;
 end if;
 if v_last=v_today-1 then
   select least(streak_day+1,7) into v_streak from public.daily_reward_claims where user_id=v_user and reward_date=v_last;
 end if;
 v_reward:=(array[50,75,100,125,150,200,300])[v_streak];
 insert into public.daily_reward_claims(user_id,reward_date,streak_day,reward_gems)
 values(v_user,v_today,v_streak,v_reward)
 on conflict(user_id,reward_date) do nothing returning id into v_inserted;
 if v_inserted is null then
   return query select false,c.streak_day,c.reward_gems,coalesce(w.balance_gems,0),v_owner,(date_trunc('day',now() at time zone 'utc')+interval '1 day') at time zone 'utc'
   from public.daily_reward_claims c left join public.gem_wallets w on w.user_id=v_user where c.user_id=v_user and c.reward_date=v_today;
   return;
 end if;
 if not v_owner then
   insert into public.gem_wallets(user_id,balance_gems) values(v_user,v_reward)
   on conflict(user_id) do update set balance_gems=public.gem_wallets.balance_gems+excluded.balance_gems,updated_at=now();
   insert into public.gem_wallet_transactions(user_id,amount_gems,transaction_type)
   values(v_user,v_reward,'adjustment');
 end if;
 select coalesce(balance_gems,0) into v_balance from public.gem_wallets where user_id=v_user;
 return query select true,v_streak,v_reward,v_balance,v_owner,(date_trunc('day',now() at time zone 'utc')+interval '1 day') at time zone 'utc';
end; $$;
revoke all on function public.get_my_daily_reward_status() from public,anon,authenticated;
revoke all on function public.claim_daily_reward() from public,anon,authenticated;
grant execute on function public.get_my_daily_reward_status() to authenticated;
grant execute on function public.claim_daily_reward() to authenticated;