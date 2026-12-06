-- VIP / SVIP secure membership system
create table if not exists public.membership_plans (
 id text primary key, name text not null, tier smallint not null unique check(tier in (1,2)),
 price_inr integer not null check(price_inr>0), duration_days integer not null default 30 check(duration_days between 1 and 366),
 benefits jsonb not null default '[]'::jsonb, is_active boolean not null default true,
 display_order integer not null default 0, created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);
insert into public.membership_plans(id,name,tier,price_inr,duration_days,benefits,display_order) values
('vip_30d','VIP',1,199,30,'["VIP profile badge","Exclusive member identity","Monthly gift benefits","Premium profile highlight"]'::jsonb,1),
('svip_30d','SVIP',2,499,30,'["SVIP premium badge","Exclusive gifts","Profile effects","Premium identity","SVIP privilege levels"]'::jsonb,2)
on conflict(id) do update set name=excluded.name,tier=excluded.tier,price_inr=excluded.price_inr,duration_days=excluded.duration_days,benefits=excluded.benefits,display_order=excluded.display_order,updated_at=now();
create table if not exists public.membership_orders (
 id uuid primary key default gen_random_uuid(), user_id uuid not null references auth.users(id),
 plan_id text not null references public.membership_plans(id), amount_paise integer not null check(amount_paise>0),
 razorpay_order_id text unique, razorpay_payment_id text unique,
 status text not null default 'created' check(status in ('created','paid','failed','refunded')),
 created_at timestamptz not null default now(), paid_at timestamptz
);
create index if not exists membership_orders_user_created_idx on public.membership_orders(user_id,created_at desc);
create table if not exists public.user_memberships (
 id uuid primary key default gen_random_uuid(), user_id uuid not null references auth.users(id),
 plan_id text not null references public.membership_plans(id), tier smallint not null check(tier in (1,2)),
 starts_at timestamptz not null default now(), expires_at timestamptz not null,
 source_order_id uuid unique references public.membership_orders(id), created_at timestamptz not null default now(),
 check(expires_at>starts_at)
);
create index if not exists user_memberships_user_expiry_idx on public.user_memberships(user_id,expires_at desc);
alter table public.membership_plans enable row level security;
alter table public.membership_orders enable row level security;
alter table public.user_memberships enable row level security;
drop policy if exists "membership plans readable" on public.membership_plans;
create policy "membership plans readable" on public.membership_plans for select to authenticated using(is_active=true);
drop policy if exists "users read own membership orders" on public.membership_orders;
create policy "users read own membership orders" on public.membership_orders for select to authenticated using(auth.uid()=user_id);
drop policy if exists "users read own memberships" on public.user_memberships;
create policy "users read own memberships" on public.user_memberships for select to authenticated using(auth.uid()=user_id);
revoke all on public.membership_plans from anon,authenticated; grant select on public.membership_plans to authenticated;
revoke all on public.membership_orders from anon,authenticated; grant select on public.membership_orders to authenticated;
revoke all on public.user_memberships from anon,authenticated; grant select on public.user_memberships to authenticated;
create or replace function public.activate_paid_membership_order(p_order_id uuid,p_razorpay_payment_id text)
returns jsonb language plpgsql security definer set search_path=public as $$
declare v_order public.membership_orders%rowtype; v_plan public.membership_plans%rowtype; v_start timestamptz; v_expiry timestamptz; v_membership_id uuid;
begin
 if p_razorpay_payment_id is null or length(trim(p_razorpay_payment_id))=0 then raise exception 'Payment ID is required'; end if;
 select * into v_order from public.membership_orders where id=p_order_id for update;
 if not found then raise exception 'Membership order not found'; end if;
 if v_order.status='paid' then return jsonb_build_object('status','paid','order_id',v_order.id); end if;
 if v_order.status<>'created' then raise exception 'Order is not payable'; end if;
 select * into v_plan from public.membership_plans where id=v_order.plan_id and is_active=true;
 if not found then raise exception 'Membership plan is inactive'; end if;
 select greatest(now(),max(expires_at)) into v_start from public.user_memberships where user_id=v_order.user_id and expires_at>now();
 v_start:=coalesce(v_start,now()); v_expiry:=v_start+make_interval(days=>v_plan.duration_days);
 update public.membership_orders set status='paid',razorpay_payment_id=p_razorpay_payment_id,paid_at=now() where id=v_order.id;
 insert into public.user_memberships(user_id,plan_id,tier,starts_at,expires_at,source_order_id) values(v_order.user_id,v_plan.id,v_plan.tier,v_start,v_expiry,v_order.id) returning id into v_membership_id;
 return jsonb_build_object('status','paid','membership_id',v_membership_id,'expires_at',v_expiry);
end; $$;
revoke all on function public.activate_paid_membership_order(uuid,text) from public,anon,authenticated;
grant execute on function public.activate_paid_membership_order(uuid,text) to service_role;
create or replace function public.get_my_membership()
returns jsonb language sql stable security definer set search_path=public as $$
 select coalesce((select jsonb_build_object('plan_id',m.plan_id,'tier',m.tier,'name',p.name,'starts_at',m.starts_at,'expires_at',m.expires_at,'benefits',p.benefits)
 from public.user_memberships m join public.membership_plans p on p.id=m.plan_id
 where m.user_id=auth.uid() and m.expires_at>now() order by m.tier desc,m.expires_at desc limit 1),
 jsonb_build_object('plan_id',null,'tier',0,'name',null,'starts_at',null,'expires_at',null,'benefits','[]'::jsonb));
$$;
revoke all on function public.get_my_membership() from public,anon;
grant execute on function public.get_my_membership() to authenticated;
