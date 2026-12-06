create table if not exists public.user_feedback(
 id uuid primary key default gen_random_uuid(),user_id uuid not null references auth.users(id) on delete cascade,
 category text not null default 'general' check(category in ('general','bug','payment','safety','feature')),
 message text not null check(length(message) between 5 and 2000),status text not null default 'open' check(status in ('open','reviewing','resolved','closed')),
 created_at timestamptz not null default now());
alter table public.user_feedback enable row level security;
revoke all on public.user_feedback from anon,authenticated;
grant select on public.user_feedback to authenticated;
create policy "Users read own feedback" on public.user_feedback for select to authenticated using(user_id=auth.uid());
create or replace function public.submit_user_feedback(p_category text,p_message text)
returns uuid language plpgsql security definer set search_path='' as $$
declare v_id uuid;
begin
 if auth.uid() is null then raise exception 'Authentication required'; end if;
 if p_category not in ('general','bug','payment','safety','feature') then raise exception 'Invalid feedback category'; end if;
 if p_message is null or length(trim(p_message))<5 or length(trim(p_message))>2000 then raise exception 'Feedback must be 5–2000 characters'; end if;
 insert into public.user_feedback(user_id,category,message) values(auth.uid(),p_category,trim(p_message)) returning id into v_id;
 return v_id;
end; $$;
revoke all on function public.submit_user_feedback(text,text) from public,anon;
grant execute on function public.submit_user_feedback(text,text) to authenticated;
create table if not exists public.user_blocks(
 blocker_user_id uuid not null references auth.users(id) on delete cascade,
 blocked_user_id uuid not null references auth.users(id) on delete cascade,
 created_at timestamptz not null default now(),
 primary key(blocker_user_id,blocked_user_id),check(blocker_user_id<>blocked_user_id));
alter table public.user_blocks enable row level security;
revoke all on public.user_blocks from anon,authenticated;
grant select on public.user_blocks to authenticated;
create policy "Users read own blocklist" on public.user_blocks for select to authenticated using(blocker_user_id=auth.uid());
create or replace function public.block_user(p_user_id uuid)
returns void language plpgsql security definer set search_path='' as $$
begin
 if auth.uid() is null then raise exception 'Authentication required'; end if;
 if p_user_id is null or p_user_id=auth.uid() then raise exception 'Invalid member'; end if;
 if not exists(select 1 from auth.users where id=p_user_id) then raise exception 'Member not found'; end if;
 insert into public.user_blocks(blocker_user_id,blocked_user_id) values(auth.uid(),p_user_id) on conflict do nothing;
end; $$;
create or replace function public.unblock_user(p_user_id uuid)
returns void language plpgsql security definer set search_path='' as $$
begin
 if auth.uid() is null then raise exception 'Authentication required'; end if;
 delete from public.user_blocks where blocker_user_id=auth.uid() and blocked_user_id=p_user_id;
end; $$;
revoke all on function public.block_user(uuid),public.unblock_user(uuid) from public,anon;
grant execute on function public.block_user(uuid),public.unblock_user(uuid) to authenticated;