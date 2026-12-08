create or replace function public.get_my_cosmetic_inventory(p_category text)
returns table(cosmetic_id text,category text,name text,emoji text,description text,quantity integer,is_equipped boolean)
language plpgsql security definer set search_path=''
as $$
declare v_user uuid:=auth.uid();
begin
 if v_user is null then raise exception 'Authentication required' using errcode='28000'; end if;
 if p_category not in ('frames','props','badges') then raise exception 'Invalid category'; end if;
 insert into public.user_cosmetic_inventory(user_id,cosmetic_id)
 values(v_user,'starter_gold_frame')
 on conflict on constraint user_cosmetic_inventory_pkey do nothing;
 if p_category='badges' then
   insert into public.user_cosmetic_inventory(user_id,cosmetic_id)
   values(v_user,'welcome_badge')
   on conflict on constraint user_cosmetic_inventory_pkey do nothing;
 end if;
 return query
 select c.id,c.category,c.name,c.emoji,c.description,coalesce(i.quantity,0),
   exists(select 1 from public.user_cosmetic_equipment e where e.user_id=v_user and e.cosmetic_id=c.id)
 from public.cosmetic_catalog c
 left join public.user_cosmetic_inventory i on i.cosmetic_id=c.id and i.user_id=v_user
 where c.category=p_category and c.is_active
 order by c.display_order,c.name;
end;
$$;
revoke all on function public.get_my_cosmetic_inventory(text) from public,anon,authenticated;
grant execute on function public.get_my_cosmetic_inventory(text) to authenticated;