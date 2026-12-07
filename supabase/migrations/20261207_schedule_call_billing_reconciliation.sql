create extension if not exists pg_cron with schema pg_catalog;
create or replace function public.reconcile_active_private_calls()
returns jsonb language plpgsql security definer set search_path=public,pg_temp as $$
declare v_call record; v_billing jsonb; v_settlement jsonb; v_checked integer:=0; v_ended integer:=0;
begin
 for v_call in select id,caller_user_id,host_user_id,public_live_room_id from public.live_call_sessions where status='accepted' order by accepted_at asc limit 100
 loop
  v_checked:=v_checked+1;
  v_billing:=public.bill_private_call_minute(v_call.id,v_call.caller_user_id);
  if coalesce((v_billing->>'should_end')::boolean,false) then
   v_settlement:=public.settle_private_call(v_call.id,v_call.caller_user_id);
   if v_call.public_live_room_id is not null then
    update public.public_live_rooms set status='live',updated_at=now() where id=v_call.public_live_room_id and host_user_id=v_call.host_user_id and status='paused_for_private_call';
   end if;
   v_ended:=v_ended+1;
  end if;
 end loop;
 return jsonb_build_object('checked',v_checked,'ended_for_insufficient_balance',v_ended,'processed_at',now());
end; $$;
revoke all on function public.reconcile_active_private_calls() from public,anon,authenticated;
grant execute on function public.reconcile_active_private_calls() to service_role;
select cron.unschedule(jobid) from cron.job where jobname='masti-masala-call-billing';
select cron.schedule('masti-masala-call-billing','* * * * *','select public.reconcile_active_private_calls();');