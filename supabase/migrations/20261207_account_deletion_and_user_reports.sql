create table if not exists public.user_reports (
 id uuid primary key default gen_random_uuid(), reporter_user_id uuid not null references auth.users(id) on delete cascade,
 reported_user_id uuid not null references auth.users(id) on delete cascade,
 category text not null check(category in ('harassment','spam','impersonation','inappropriate_content','underage_safety','scam','other')),
 message text not null check(length(message) between 10 and 1000), status text not null default 'open' check(status in ('open','reviewing','actioned','dismissed')),
 created_at timestamptz not null default now(), constraint user_reports_no_self_report check(reporter_user_id<>reported_user_id)
);
create index if not exists user_reports_status_created_idx on public.user_reports(status,created_at desc);
alter table public.user_reports enable row level security;
revoke all on public.user_reports from anon,authenticated;
create table if not exists public.account_deletion_requests (
 id uuid primary key default gen_random_uuid(),user_id uuid not null references auth.users(id) on delete cascade,
 reason text check(reason is null or length(reason)<=1000),status text not null default 'open' check(status in ('open','reviewing','export_ready','closed','cancelled')),
 created_at timestamptz not null default now(),updated_at timestamptz not null default now()
);
create index if not exists account_deletion_requests_user_idx on public.account_deletion_requests(user_id,created_at desc);
alter table public.account_deletion_requests enable row level security;
revoke all on public.account_deletion_requests from anon,authenticated;
create or replace function public.submit_user_report(p_reported_user_id uuid,p_category text,p_message text)
returns uuid language plpgsql security definer set search_path=public,pg_temp as $$
declare v_id uuid;
begin
 if auth.uid() is null then raise exception 'Sign in required' using errcode='42501'; end if;
 if p_reported_user_id=auth.uid() then raise exception 'You cannot report your own account'; end if;
 if p_category not in ('harassment','spam','impersonation','inappropriate_content','underage_safety','scam','other') then raise exception 'Invalid report category'; end if;
 if length(trim(p_message))<10 or length(p_message)>1000 then raise exception 'Report details must be 10–1000 characters'; end if;
 insert into public.user_reports(reporter_user_id,reported_user_id,category,message) values(auth.uid(),p_reported_user_id,p_category,trim(p_message)) returning id into v_id;return v_id;
end; $$;
create or replace function public.admin_list_user_reports()
returns table(id uuid,reporter_user_id uuid,reporter_name text,reported_user_id uuid,reported_name text,category text,message text,status text,created_at timestamptz)
language plpgsql security definer set search_path=public,pg_temp as $$
begin
 if coalesce(auth.jwt()->'app_metadata'->>'role','') not in ('admin','owner') then raise exception 'Administrator access required' using errcode='42501'; end if;
 return query select r.id,r.reporter_user_id,coalesce(a.display_name,'Member'),r.reported_user_id,coalesce(b.display_name,'Member'),r.category,r.message,r.status,r.created_at from public.user_reports r left join public.profiles a on a.id=r.reporter_user_id left join public.profiles b on b.id=r.reported_user_id order by r.created_at desc limit 200;
end; $$;
create or replace function public.admin_update_user_report(p_report_id uuid,p_status text)
returns boolean language plpgsql security definer set search_path=public,pg_temp as $$
begin
 if coalesce(auth.jwt()->'app_metadata'->>'role','') not in ('admin','owner') then raise exception 'Administrator access required' using errcode='42501'; end if;
 if p_status not in ('open','reviewing','actioned','dismissed') then raise exception 'Invalid report status'; end if;
 update public.user_reports set status=p_status where id=p_report_id;return found;
end; $$;
create or replace function public.request_account_deletion(p_reason text default null)
returns uuid language plpgsql security definer set search_path=public,pg_temp as $$
declare v_id uuid;
begin
 if auth.uid() is null then raise exception 'Sign in required' using errcode='42501'; end if;
 if p_reason is not null and length(p_reason)>1000 then raise exception 'Reason is too long'; end if;
 if exists(select 1 from public.account_deletion_requests where user_id=auth.uid() and status in ('open','reviewing','export_ready')) then raise exception 'An active deletion request already exists'; end if;
 insert into public.account_deletion_requests(user_id,reason) values(auth.uid(),nullif(trim(p_reason),'')) returning id into v_id;return v_id;
end; $$;
create or replace function public.get_my_deletion_request()
returns table(id uuid,status text,reason text,created_at timestamptz,updated_at timestamptz)
language sql security definer set search_path=public,pg_temp as $$ select id,status,reason,created_at,updated_at from public.account_deletion_requests where user_id=auth.uid() order by created_at desc limit 1; $$;
create or replace function public.cancel_my_deletion_request()
returns boolean language plpgsql security definer set search_path=public,pg_temp as $$
begin update public.account_deletion_requests set status='cancelled',updated_at=now() where user_id=auth.uid() and status in ('open','reviewing');return found;end; $$;
create or replace function public.admin_list_deletion_requests()
returns table(id uuid,user_id uuid,display_name text,email text,reason text,status text,created_at timestamptz)
language plpgsql security definer set search_path=public,auth,pg_temp as $$
begin
 if coalesce(auth.jwt()->'app_metadata'->>'role','') not in ('admin','owner') then raise exception 'Administrator access required' using errcode='42501'; end if;
 return query select d.id,d.user_id,coalesce(p.display_name,'Member'),u.email,d.reason,d.status,d.created_at from public.account_deletion_requests d left join public.profiles p on p.id=d.user_id left join auth.users u on u.id=d.user_id order by d.created_at desc limit 200;
end; $$;
create or replace function public.admin_update_deletion_request(p_request_id uuid,p_status text)
returns boolean language plpgsql security definer set search_path=public,pg_temp as $$
begin
 if coalesce(auth.jwt()->'app_metadata'->>'role','') not in ('admin','owner') then raise exception 'Administrator access required' using errcode='42501'; end if;
 if p_status not in ('open','reviewing','export_ready','closed') then raise exception 'Invalid request status'; end if;
 update public.account_deletion_requests set status=p_status,updated_at=now() where id=p_request_id;return found;
end; $$;
revoke all on function public.submit_user_report(uuid,text,text),public.admin_list_user_reports(),public.admin_update_user_report(uuid,text),public.request_account_deletion(text),public.get_my_deletion_request(),public.cancel_my_deletion_request(),public.admin_list_deletion_requests(),public.admin_update_deletion_request(uuid,text) from public,anon,authenticated;
grant execute on function public.submit_user_report(uuid,text,text),public.admin_list_user_reports(),public.admin_update_user_report(uuid,text),public.request_account_deletion(text),public.get_my_deletion_request(),public.cancel_my_deletion_request(),public.admin_list_deletion_requests(),public.admin_update_deletion_request(uuid,text) to authenticated;