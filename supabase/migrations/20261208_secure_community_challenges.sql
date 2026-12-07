create table if not exists public.challenge_reward_claims (
 id uuid primary key default gen_random_uuid(),
 user_id uuid not null references auth.users(id) on delete cascade,
 challenge_key text not null check (challenge_key in ('daily_follow_1','daily_like_2','weekly_follow_3','weekly_like_5')),
 period_start date not null,
 reward_gems bigint not null check (reward_gems between 1 and 500),
 created_at timestamptz not null default now(),
 constraint challenge_reward_claims_user_challenge_period_key unique(user_id,challenge_key,period_start)
);
alter table public.challenge_reward_claims enable row level security;
revoke all on public.challenge_reward_claims from public,anon,authenticated;
create or replace function public.get_my_challenge_status()
returns table(challenge_key text,title text,description text,period text,progress integer,target integer,reward_gems integer,claimed boolean,period_start date)
language plpgsql security definer set search_path=''
as $$
declare v_user uuid:=auth.uid(); v_day date:=(timezone('utc',now()))::date; v_week date:=date_trunc('week',timezone('utc',now()))::date;
begin
 if v_user is null then raise exception 'Authentication required' using errcode='28000'; end if;
 return query with defs as (
  select * from (values
   ('daily_follow_1'::text,'Follow 1 creator'::text,'Follow one creator today. No Gems required.'::text,'Daily'::text,1,20,v_day),
   ('daily_like_2','Like 2 profiles','Like two member profiles today. No Gems required.','Daily',2,20,v_day),
   ('weekly_follow_3','Follow 3 creators','Follow three creators this week.','Weekly',3,50,v_week),
   ('weekly_like_5','Like 5 profiles','Like five member profiles this week.','Weekly',5,50,v_week)
  ) as x(k,t,d,p,tgt,rew,ps)
 ), counts as (
  select d.*,case d.k
   when 'daily_follow_1' then (select count(*)::integer from public.user_follows f where f.follower_id=v_user and f.created_at >= d.ps::timestamptz and f.created_at < (d.ps+1)::timestamptz)
   when 'weekly_follow_3' then (select count(*)::integer from public.user_follows f where f.follower_id=v_user and f.created_at >= d.ps::timestamptz and f.created_at < (d.ps+7)::timestamptz)
   when 'daily_like_2' then (select count(*)::integer from public.profile_likes l where l.liker_id=v_user and l.created_at >= d.ps::timestamptz and l.created_at < (d.ps+1)::timestamptz)
   when 'weekly_like_5' then (select count(*)::integer from public.profile_likes l where l.liker_id=v_user and l.created_at >= d.ps::timestamptz and l.created_at < (d.ps+7)::timestamptz)
  end as cnt from defs d
 )
 select c.k,c.t,c.d,c.p,least(c.cnt,c.tgt),c.tgt,c.rew,exists(select 1 from public.challenge_reward_claims r where r.user_id=v_user and r.challenge_key=c.k and r.period_start=c.ps),c.ps
 from counts c order by case when c.p='Daily' then 0 else 1 end,c.k;
end; $$;
create or replace function public.claim_my_challenge_reward(p_challenge_key text)
returns table(claimed boolean,reward_gems integer,wallet_balance bigint,owner_unlimited boolean)
language plpgsql security definer set search_path=''
as $$
declare v_user uuid:=auth.uid(); v_status record; v_owner boolean:=false; v_balance bigint:=0; v_inserted uuid;
begin
 if v_user is null then raise exception 'Authentication required' using errcode='28000'; end if;
 select * into v_status from public.get_my_challenge_status() s where s.challenge_key=p_challenge_key;
 if not found then raise exception 'Unknown challenge'; end if;
 if v_status.claimed then
  select coalesce(balance_gems,0) into v_balance from public.gem_wallets where user_id=v_user;
  select coalesce(is_owner,false) into v_owner from public.profiles where id=v_user;
  return query select false,v_status.reward_gems,coalesce(v_balance,0),coalesce(v_owner,false); return;
 end if;
 if v_status.progress < v_status.target then raise exception 'Challenge is not complete yet'; end if;
 select coalesce(is_owner,false) into v_owner from public.profiles where id=v_user;
 insert into public.challenge_reward_claims(user_id,challenge_key,period_start,reward_gems)
 values(v_user,p_challenge_key,v_status.period_start,v_status.reward_gems)
 on conflict(user_id,challenge_key,period_start) do nothing returning id into v_inserted;
 if v_inserted is null then
  select coalesce(balance_gems,0) into v_balance from public.gem_wallets where user_id=v_user;
  return query select false,v_status.reward_gems,coalesce(v_balance,0),coalesce(v_owner,false); return;
 end if;
 if not coalesce(v_owner,false) then
  insert into public.gem_wallets(user_id,balance_gems) values(v_user,v_status.reward_gems)
  on conflict(user_id) do update set balance_gems=public.gem_wallets.balance_gems+excluded.balance_gems,updated_at=now();
  insert into public.gem_wallet_transactions(user_id,amount_gems,transaction_type) values(v_user,v_status.reward_gems,'adjustment');
 end if;
 select coalesce(balance_gems,0) into v_balance from public.gem_wallets where user_id=v_user;
 return query select true,v_status.reward_gems,coalesce(v_balance,0),coalesce(v_owner,false);
end; $$;
revoke all on function public.get_my_challenge_status() from public,anon,authenticated;
revoke all on function public.claim_my_challenge_reward(text) from public,anon,authenticated;
grant execute on function public.get_my_challenge_status() to authenticated;
grant execute on function public.claim_my_challenge_reward(text) to authenticated;