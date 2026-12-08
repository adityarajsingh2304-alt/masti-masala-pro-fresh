-- Final approved business split: 27% host / 73% platform.
-- Applies to new settlements only; historical ledger rows remain unchanged.
-- This supersedes the temporary 60/40 migration for private calls, live gifts,
-- and party-room gifts.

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
    if position('0.60' in def)=0 then
      raise exception 'Expected 60%% host split not found in %', fn;
    end if;
    changed := replace(def, '0.60', '0.27');
    changed := replace(changed, '60% host / 40% platform', '27% host / 73% platform');
    execute changed;
  end loop;
end $$;
