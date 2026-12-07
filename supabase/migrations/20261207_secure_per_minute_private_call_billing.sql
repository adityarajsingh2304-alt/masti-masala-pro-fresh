alter table public.live_call_sessions add column if not exists billed_minutes integer not null default 0, add column if not exists billed_gems bigint not null default 0, add column if not exists settled_at timestamptz;
create or replace function public.bill_private_call_minute(p_call_id uuid,p_actor_user_id uuid) returns jsonb language plpgsql security definer set search_path=public,pg_temp as $$
declare v_call public.live_call_sessions%rowtype; v_rate integer; v_owner boolean:=false; v_balance bigint:=0; v_next integer; v_target integer; v_charged integer:=0; v_stopped boolean:=false; v_key text;
begin
 if p_actor_user_id is null then raise exception 'Call participant required'; end if;
 select * into v_call from public.live_call_sessions where id=p_call_id for update;
 if not found then raise exception 'Call session not found'; end if;
 if p_actor_user_id not in(v_call.caller_user_id,v_call.host_user_id) then raise exception 'Only a call participant can bill this call'; end if;
 if v_call.status<>'accepted' or v_call.accepted_at is null then return jsonb_build_object('status',v_call.status,'should_end',v_call.status in ('ended','rejected','expired'),'billed_minutes',coalesce(v_call.billed_minutes,0),'billed_gems',coalesce(v_call.billed_gems,0)); end if;
 select coalesce(rate_gems_per_minute,1800) into v_rate from public.host_rate_settings where host_user_id=v_call.host_user_id;
 v_rate:=coalesce(v_rate,1800); if v_rate<1800 or v_rate>30000 or mod(v_rate,5)<>0 then raise exception 'Host call rate is invalid'; end if;
 select coalesce(is_owner,false) into v_owner from public.profiles where id=v_call.caller_user_id;
 v_target:=least(1440,1+greatest(0,floor(extract(epoch from(now()-v_call.accepted_at))/60)::integer));
 while coalesce(v_call.billed_minutes,0)<v_target loop
  v_next:=coalesce(v_call.billed_minutes,0)+1; v_key:='call-minute:'||v_call.id::text||':'||v_next::text;
  if not coalesce(v_owner,false) then
   select coalesce(balance_gems,0) into v_balance from public.gem_wallets where user_id=v_call.caller_user_id for update;
   if coalesce(v_balance,0)<v_rate then v_stopped:=true; exit; end if;
   update public.gem_wallets set balance_gems=balance_gems-v_rate,updated_at=now() where user_id=v_call.caller_user_id;
  end if;
  insert into public.gem_spend_transactions(user_id,idempotency_key,spend_type,gems,points_awarded) values(v_call.caller_user_id,v_key,'call',v_rate,v_rate) on conflict(user_id,idempotency_key) do nothing;
  perform * from public.apply_level_spend_points(v_call.caller_user_id,'call',v_rate);
  update public.live_call_sessions set billed_minutes=v_next,billed_gems=coalesce(billed_gems,0)+v_rate where id=v_call.id returning * into v_call;
  v_charged:=v_charged+1;
 end loop;
 if not coalesce(v_owner,false) then select coalesce(balance_gems,0) into v_balance from public.gem_wallets where user_id=v_call.caller_user_id; end if;
 return jsonb_build_object('status',v_call.status,'should_end',v_stopped,'billed_minutes',v_call.billed_minutes,'billed_gems',v_call.billed_gems,'minutes_charged_now',v_charged,'balance_gems',v_balance,'owner_unlimited',coalesce(v_owner,false),'rate_gems_per_minute',v_rate);
end; $$;
revoke all on function public.bill_private_call_minute(uuid,uuid) from public,anon,authenticated;
grant execute on function public.bill_private_call_minute(uuid,uuid) to service_role;
create or replace function public.settle_private_call(p_call_id uuid,p_actor_user_id uuid) returns jsonb language plpgsql security definer set search_path=public,pg_temp as $$
declare v_call public.live_call_sessions%rowtype; v_rate integer; v_duration integer; v_gross bigint; v_host_gems bigint; v_platform_gems bigint; v_owner boolean:=false;
begin
 select * into v_call from public.live_call_sessions where id=p_call_id for update;
 if not found then raise exception 'Call session not found'; end if;
 if p_actor_user_id is null or p_actor_user_id not in(v_call.caller_user_id,v_call.host_user_id) then raise exception 'Only a call participant can settle this call'; end if;
 if v_call.status='ended' then return jsonb_build_object('ended',true,'already_settled',v_call.settled_at is not null,'billed_minutes',v_call.billed_minutes,'billed_gems',v_call.billed_gems); end if;
 if v_call.status<>'accepted' or v_call.accepted_at is null then raise exception 'Only an accepted call can be settled'; end if;
 select coalesce(rate_gems_per_minute,1800) into v_rate from public.host_rate_settings where host_user_id=v_call.host_user_id;
 v_rate:=coalesce(v_rate,1800); if v_rate<1800 or v_rate>30000 or mod(v_rate,5)<>0 then raise exception 'Host call rate is invalid'; end if;
 v_duration:=greatest(0,least(86400,ceil(extract(epoch from(now()-v_call.accepted_at)))::integer));
 v_gross:=coalesce(v_call.billed_gems,0);
 if v_gross<>coalesce(v_call.billed_minutes,0)::bigint*v_rate then raise exception 'Call billing ledger does not reconcile'; end if;
 v_host_gems:=(v_gross*60)/100; v_platform_gems:=(v_gross*40)/100;
 if v_host_gems+v_platform_gems<>v_gross then raise exception 'Call rate must produce exact 60/40 split'; end if;
 select coalesce(is_owner,false) into v_owner from public.profiles where id=v_call.caller_user_id;
 if v_gross>0 then insert into public.host_earnings_ledger(host_user_id,call_id,gross_gems,host_gems,platform_gems,rate_gems_per_minute,duration_seconds) values(v_call.host_user_id,v_call.id,v_gross,v_host_gems,v_platform_gems,v_rate,v_duration) on conflict(call_id) do nothing; end if;
 update public.live_call_sessions set status='ended',ended_at=now(),settled_at=now() where id=v_call.id;
 return jsonb_build_object('ended',true,'duration_seconds',v_duration,'billed_minutes',v_call.billed_minutes,'billed_gems',v_gross,'host_gems',v_host_gems,'platform_gems',v_platform_gems,'owner_unlimited',coalesce(v_owner,false));
end; $$;
revoke all on function public.settle_private_call(uuid,uuid) from public,anon,authenticated;
grant execute on function public.settle_private_call(uuid,uuid) to service_role;