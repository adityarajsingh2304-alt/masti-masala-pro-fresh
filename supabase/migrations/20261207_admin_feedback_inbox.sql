create or replace function public.admin_list_user_feedback()
returns table(id uuid,user_id uuid,display_name text,category text,message text,status text,created_at timestamptz)
language plpgsql security definer set search_path=public,pg_temp as $$
begin
 if coalesce(auth.jwt()->'app_metadata'->>'role','') not in ('admin','owner') then
  raise exception 'Administrator access required' using errcode='42501';
 end if;
 return query select f.id,f.user_id,coalesce(p.display_name,'Member'),f.category,f.message,f.status,f.created_at
 from public.user_feedback f left join public.profiles p on p.id=f.user_id order by f.created_at desc limit 200;
end; $$;
create or replace function public.admin_update_user_feedback(p_feedback_id uuid,p_status text)
returns boolean language plpgsql security definer set search_path=public,pg_temp as $$
begin
 if coalesce(auth.jwt()->'app_metadata'->>'role','') not in ('admin','owner') then
  raise exception 'Administrator access required' using errcode='42501';
 end if;
 if p_status not in ('open','reviewing','resolved','closed') then raise exception 'Invalid feedback status'; end if;
 update public.user_feedback set status=p_status where id=p_feedback_id;
 return found;
end; $$;
revoke all on function public.admin_list_user_feedback() from public,anon,authenticated;
revoke all on function public.admin_update_user_feedback(uuid,text) from public,anon,authenticated;
grant execute on function public.admin_list_user_feedback() to authenticated;
grant execute on function public.admin_update_user_feedback(uuid,text) to authenticated;