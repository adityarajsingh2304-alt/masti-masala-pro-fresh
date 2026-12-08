-- Masti Masala Pro: final commission policy
-- Owner/platform: 73%; host: 27%.
-- Applies to private video-call settlement. Live and Party gift settlement
-- functions already use floor(gross_gems * 0.27) for the host share.
-- This migration changes future settlements only; historical ledger rows remain immutable.

CREATE OR REPLACE FUNCTION public.settle_private_call(p_call_id uuid, p_actor_user_id uuid)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public', 'pg_temp'
AS $function$
declare
  v_call public.live_call_sessions%rowtype;
  v_rate integer;
  v_duration integer;
  v_gross bigint;
  v_host_gems bigint;
  v_platform_gems bigint;
  v_owner boolean:=false;
  v_caller_name text;
  v_host_name text;
  v_summary text;
begin
  select * into v_call from public.live_call_sessions where id=p_call_id for update;
  if not found then raise exception 'Call session not found'; end if;
  if p_actor_user_id is null or p_actor_user_id not in(v_call.caller_user_id,v_call.host_user_id) then
    raise exception 'Only a call participant can end this call';
  end if;

  if v_call.status='ended' then
    select jsonb_build_object(
      'ended',true,'already_settled',v_call.settled_at is not null,
      'duration_seconds',coalesce(l.duration_seconds,0),
      'billed_minutes',coalesce(v_call.billed_minutes,0),
      'billed_gems',coalesce(v_call.billed_gems,0),
      'host_gems',coalesce(l.host_gems,0),'platform_gems',coalesce(l.platform_gems,0)
    ) into v_summary
    from (select 1) x left join public.host_earnings_ledger l on l.call_id=v_call.id;
    return v_summary::jsonb;
  end if;
  if v_call.status<>'accepted' or v_call.accepted_at is null then
    raise exception 'Only an accepted call can be settled';
  end if;

  select coalesce(rate_gems_per_minute,1800) into v_rate
  from public.host_rate_settings where host_user_id=v_call.host_user_id;
  v_rate:=coalesce(v_rate,1800);
  if v_rate<1800 or v_rate>30000 or mod(v_rate,5)<>0 then
    raise exception 'Host call rate is invalid';
  end if;

  v_duration:=greatest(0,least(86400,ceil(extract(epoch from(now()-v_call.accepted_at)))::integer));
  v_gross:=coalesce(v_call.billed_gems,0);
  if v_gross<>coalesce(v_call.billed_minutes,0)::bigint*v_rate then
    raise exception 'Call billing ledger does not reconcile';
  end if;

  -- Final business split: 27% host / 73% platform (owner).
  v_host_gems:=floor(v_gross*0.27)::bigint;
  v_platform_gems:=v_gross-v_host_gems;
  if v_host_gems+v_platform_gems<>v_gross then
    raise exception 'Call earnings do not reconcile';
  end if;

  select coalesce(is_owner,false) into v_owner from public.profiles where id=v_call.caller_user_id;
  if v_gross>0 then
    insert into public.host_earnings_ledger(host_user_id,call_id,gross_gems,host_gems,platform_gems,rate_gems_per_minute,duration_seconds)
    values(v_call.host_user_id,v_call.id,v_gross,v_host_gems,v_platform_gems,v_rate,v_duration)
    on conflict(call_id) do nothing;
  end if;

  update public.live_call_sessions set status='ended',ended_at=now(),settled_at=now() where id=v_call.id;

  select coalesce(display_name,'Caller') into v_caller_name from public.profiles where id=v_call.caller_user_id;
  select coalesce(display_name,'Host') into v_host_name from public.profiles where id=v_call.host_user_id;
  v_summary:=format(
    'Call duration: %s. Gems spent: %s. Host earned: %s Gems. Platform share: %s Gems.',
    to_char(make_interval(secs=>v_duration),'HH24:MI:SS'),
    v_gross,v_host_gems,v_platform_gems
  );

  insert into public.app_notifications(recipient_user_id,actor_user_id,event_type,title,body,reference_id)
  values
    (v_call.caller_user_id,v_call.host_user_id,'private_call_summary','Private call summary',
      v_summary||' Thank you for using Masti Masala Pro.',v_call.id),
    (v_call.host_user_id,v_call.caller_user_id,'private_call_summary','Private call summary',
      v_summary||' Thank you for hosting on Masti Masala Pro.',v_call.id)
  on conflict (recipient_user_id,reference_id) where event_type='private_call_summary' do nothing;

  return jsonb_build_object(
    'ended',true,'duration_seconds',v_duration,'billed_minutes',v_call.billed_minutes,
    'billed_gems',v_gross,'host_gems',v_host_gems,'platform_gems',v_platform_gems,
    'owner_unlimited',coalesce(v_owner,false)
  );
end;
$function$;
