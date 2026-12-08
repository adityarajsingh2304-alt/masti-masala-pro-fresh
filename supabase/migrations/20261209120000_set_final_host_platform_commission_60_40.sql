-- Final approved business split: 60% host / 40% platform.
-- Applies to new settlements only; historical ledger rows are intentionally unchanged.
do $$
declare
  fn text;
  def text;
  changed text;
begin
  foreach fn in array array[
    'public.settle_private_call(uuid,uuid)',
    'public.send_live_gift(uuid,text,text)',
    'public.send_party_room_gift(uuid,text,text)'
  ] loop
    def := pg_get_functiondef(fn::regprocedure);
    if position('0.27' in def)=0 then
      raise exception 'Expected old 27%% split not found in %', fn;
    end if;
    changed := replace(def, '0.27', '0.60');
    changed := replace(changed, '27% host / 73% platform', '60% host / 40% platform');
    execute changed;
  end loop;
end $$;
