-- Membership purchase bonus gems (30-day plans)
alter table public.membership_plans
  add column if not exists bonus_gems bigint not null default 0 check (bonus_gems >= 0);

alter table public.membership_orders
  add column if not exists bonus_gems bigint not null default 0 check (bonus_gems >= 0);

update public.membership_plans
set bonus_gems = case id
  when 'vip_30d' then 15800
  when 'svip_30d' then 25800
  else bonus_gems
end,
updated_at = now()
where id in ('vip_30d','svip_30d');
