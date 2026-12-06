-- Credit membership bonus gems atomically after verified Razorpay capture.
alter table public.membership_plans
 add column if not exists bonus_gems bigint not null default 0 check (bonus_gems >= 0);
alter table public.membership_orders
 add column if not exists bonus_gems bigint not null default 0 check (bonus_gems >= 0);

update public.membership_plans set bonus_gems=15800,updated_at=now() where id='vip_30d';
update public.membership_plans set bonus_gems=20800,updated_at=now() where id='svip_30d';

create or replace function public.activate_paid_membership_order(p_order_id uuid,p_razorpay_payment_id text)
returns jsonb
language plpgsql
security definer
set search_path=public
as $$
declare
 v_order public.membership_orders%rowtype;
 v_plan public.membership_plans%rowtype;
 v_start timestamptz;
 v_expiry timestamptz;
 v_membership_id uuid;
begin
 if p_razorpay_payment_id is null or length(trim(p_razorpay_payment_id))=0 then
  raise exception 'Payment ID is required';
 end if;
 select * into v_order from public.membership_orders where id=p_order_id for update;
 if not found then raise exception 'Membership order not found'; end if;
 if v_order.status='paid' then
  return jsonb_build_object('status','paid','order_id',v_order.id,'bonus_gems',v_order.bonus_gems);
 end if;
 if v_order.status<>'created' then raise exception 'Order is not payable'; end if;
 select * into v_plan from public.membership_plans where id=v_order.plan_id and is_active=true;
 if not found then raise exception 'Membership plan is inactive'; end if;
 select greatest(now(),max(expires_at)) into v_start
 from public.user_memberships where user_id=v_order.user_id and expires_at>now();
 v_start:=coalesce(v_start,now());
 v_expiry:=v_start+make_interval(days=>v_plan.duration_days);
 update public.membership_orders
 set status='paid',razorpay_payment_id=p_razorpay_payment_id,paid_at=now()
 where id=v_order.id;
 insert into public.user_memberships(user_id,plan_id,tier,starts_at,expires_at,source_order_id)
 values(v_order.user_id,v_plan.id,v_plan.tier,v_start,v_expiry,v_order.id)
 returning id into v_membership_id;
 if v_order.bonus_gems>0 then
  insert into public.gem_wallets(user_id,balance_gems,updated_at)
  values(v_order.user_id,v_order.bonus_gems,now())
  on conflict(user_id) do update
   set balance_gems=public.gem_wallets.balance_gems+excluded.balance_gems,
       updated_at=now();
  insert into public.gem_wallet_transactions(user_id,order_id,amount_gems,transaction_type)
  values(v_order.user_id,v_order.id,v_order.bonus_gems,'membership_bonus')
  on conflict(order_id) do nothing;
 end if;
 return jsonb_build_object('status','paid','membership_id',v_membership_id,'expires_at',v_expiry,'bonus_gems',v_order.bonus_gems);
end;
$$;

revoke all on function public.activate_paid_membership_order(uuid,text) from public,anon,authenticated;
grant execute on function public.activate_paid_membership_order(uuid,text) to service_role;
