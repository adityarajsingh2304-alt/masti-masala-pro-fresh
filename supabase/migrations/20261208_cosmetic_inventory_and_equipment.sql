create table if not exists public.cosmetic_catalog (
 id text primary key, category text not null check(category in ('frames','props','badges')),
 name text not null, emoji text not null default '✦', description text not null default '',
 is_active boolean not null default true, display_order integer not null default 0,
 constraint cosmetic_catalog_id_category_unique unique(id,category)
);
create table if not exists public.user_cosmetic_inventory (
 user_id uuid not null references auth.users(id) on delete cascade,
 cosmetic_id text not null references public.cosmetic_catalog(id),
 quantity integer not null default 1 check(quantity>0), acquired_at timestamptz not null default now(),
 primary key(user_id,cosmetic_id)
);
create table if not exists public.user_cosmetic_equipment (
 user_id uuid not null references auth.users(id) on delete cascade,
 category text not null check(category in ('frames','props','badges')),
 cosmetic_id text not null,
 equipped_at timestamptz not null default now(),
 primary key(user_id,category),
 constraint equipped_item_category_match foreign key(cosmetic_id,category) references public.cosmetic_catalog(id,category) deferrable initially deferred
);
insert into public.cosmetic_catalog(id,category,name,emoji,description,display_order) values
('starter_gold_frame','frames','Golden Welcome Frame','🌟','A complimentary frame for every member',1),
('royal_gold_frame','frames','Royal Gold Frame','👑','Premium profile frame',2),
('diamond_frame','frames','Diamond Aura Frame','💎','A sparkling profile frame',3),
('sparkle_prop','props','Golden Sparkle','✨','A profile decoration',1),
('crown_prop','props','Royal Crown','👑','A royal profile decoration',2),
('welcome_badge','badges','Welcome Member','🏅','Your first Masti Masala badge',1),
('vip_badge','badges','VIP Member','💠','VIP membership badge',2),
('svip_badge','badges','SVIP Member','♛','SVIP membership badge',3)
on conflict(id) do nothing;
alter table public.cosmetic_catalog enable row level security;
alter table public.user_cosmetic_inventory enable row level security;
alter table public.user_cosmetic_equipment enable row level security;
revoke all on public.cosmetic_catalog,public.user_cosmetic_inventory,public.user_cosmetic_equipment from anon,authenticated;
grant select on public.cosmetic_catalog to authenticated;
create policy cosmetic_catalog_read_active on public.cosmetic_catalog for select to authenticated using(is_active=true);
create or replace function public.get_my_cosmetic_inventory(p_category text)
returns table(cosmetic_id text,category text,name text,emoji text,description text,quantity integer,is_equipped boolean)
language plpgsql security definer set search_path=''
as $$
declare v_user uuid:=auth.uid();
begin
 if v_user is null then raise exception 'Authentication required' using errcode='28000'; end if;
 if p_category not in ('frames','props','badges') then raise exception 'Invalid category'; end if;
 insert into public.user_cosmetic_inventory(user_id,cosmetic_id) values(v_user,'starter_gold_frame') on conflict(user_id,cosmetic_id) do nothing;
 if p_category='badges' then insert into public.user_cosmetic_inventory(user_id,cosmetic_id) values(v_user,'welcome_badge') on conflict(user_id,cosmetic_id) do nothing; end if;
 return query select c.id,c.category,c.name,c.emoji,c.description,coalesce(i.quantity,0),
 exists(select 1 from public.user_cosmetic_equipment e where e.user_id=v_user and e.cosmetic_id=c.id)
 from public.cosmetic_catalog c left join public.user_cosmetic_inventory i on i.cosmetic_id=c.id and i.user_id=v_user
 where c.category=p_category and c.is_active order by c.display_order,c.name;
end; $$;
create or replace function public.equip_my_cosmetic(p_cosmetic_id text)
returns boolean language plpgsql security definer set search_path=''
as $$
declare v_user uuid:=auth.uid(); v_category text;
begin
 if v_user is null then raise exception 'Authentication required' using errcode='28000'; end if;
 select c.category into v_category from public.cosmetic_catalog c join public.user_cosmetic_inventory i on i.cosmetic_id=c.id and i.user_id=v_user where c.id=p_cosmetic_id and c.is_active;
 if v_category is null then raise exception 'You do not own this item'; end if;
 insert into public.user_cosmetic_equipment(user_id,category,cosmetic_id) values(v_user,v_category,p_cosmetic_id)
 on conflict(user_id,category) do update set cosmetic_id=excluded.cosmetic_id,equipped_at=now();
 return true;
end; $$;
revoke all on function public.get_my_cosmetic_inventory(text) from public,anon,authenticated;
revoke all on function public.equip_my_cosmetic(text) from public,anon,authenticated;
grant execute on function public.get_my_cosmetic_inventory(text) to authenticated;
grant execute on function public.equip_my_cosmetic(text) to authenticated;