-- Masti Masala Pro final commission: 70% host / 30% platform.
-- New settlements only; historical ledger rows are preserved.
do $$
declare fn text; def text; changed text;
begin
  foreach fn in array array[
    'public.settle_private_call(uuid,uuid)',
    'public.send_live_gift(uuid,text,text)',
    'public.send_party_room_gift(uuid,text,text)'
  ] loop
    def := pg_get_functiondef(fn::regprocedure);
    if position('0.70' in def)=0 then
      if position('0.60' in def)>0 then
        changed := replace(def,'0.60','0.70');
        changed := replace(changed,'60% host / 40% platform','70% host / 30% platform');
      elsif position('0.27' in def)>0 then
        changed := replace(def,'0.27','0.70');
        changed := replace(changed,'27% host / 73% platform','70% host / 30% platform');
      else
        raise exception 'Unsupported commission expression in %; no change applied', fn;
      end if;
      execute changed;
    end if;
  end loop;
end $$;

update public.platform_earning_settings
set host_share_percent=70.00, platform_share_percent=30.00, updated_at=now()
where id=true;

update public.host_rate_settings
set host_share_percent=70.00, platform_share_percent=30.00, updated_at=now()
where host_share_percent is distinct from 70.00
   or platform_share_percent is distinct from 30.00;
