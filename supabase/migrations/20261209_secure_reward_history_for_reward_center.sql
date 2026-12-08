-- Secure, per-user reward history for the Reward Center.
-- Only authenticated users can call this function; auth.uid() scopes every row.
create or replace function public.get_my_reward_history()
returns table(
  created_at timestamptz,
  reward_type text,
  description text,
  reward_gems bigint
)
language sql
security definer
set search_path=''
as $function$
  select d.created_at,
         'Daily Sign-In'::text,
         'Day '||d.streak_day::text||' streak reward'::text,
         d.reward_gems
  from public.daily_reward_claims d
  where d.user_id=auth.uid()
  union all
  select c.created_at,
         'Achievement'::text,
         c.challenge_key::text,
         c.reward_gems
  from public.challenge_reward_claims c
  where c.user_id=auth.uid()
  union all
  select s.created_at,
         'Lucky Spin'::text,
         'Daily lucky spin'::text,
         s.reward_gems::bigint
  from public.daily_lucky_spin_claims s
  where s.user_id=auth.uid()
  union all
  select t.created_at,
         'Treasure'::text,
         'Daily treasure chest'::text,
         t.reward_gems::bigint
  from public.daily_treasure_claims t
  where t.user_id=auth.uid()
  order by 1 desc
  limit 100;
$function$;

revoke all on function public.get_my_reward_history() from public, anon;
grant execute on function public.get_my_reward_history() to authenticated;
