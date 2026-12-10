-- Enforce the approved 27% host / 73% platform split in every earnings ledger.
-- Existing ledgers were empty at rollout; floor host share and assign the remainder to platform.
alter table public.host_earnings_ledger
  drop constraint if exists host_earnings_ledger_host_split_60_check,
  drop constraint if exists host_earnings_ledger_platform_split_40_check;
alter table public.host_earnings_ledger
  add constraint host_earnings_ledger_host_split_27_check
    check (host_gems = floor(gross_gems::numeric * 0.27)::bigint),
  add constraint host_earnings_ledger_platform_split_73_check
    check (platform_gems = gross_gems - floor(gross_gems::numeric * 0.27)::bigint);

alter table public.host_gift_earnings_ledger
  drop constraint if exists host_gift_earnings_host_60,
  drop constraint if exists host_gift_earnings_platform_40;
alter table public.host_gift_earnings_ledger
  add constraint host_gift_earnings_host_27
    check (host_gems = floor(gross_gems::numeric * 0.27)::bigint),
  add constraint host_gift_earnings_platform_73
    check (platform_gems = gross_gems - floor(gross_gems::numeric * 0.27)::bigint);

alter table public.party_room_gift_earnings_ledger
  drop constraint if exists party_room_gift_earnings_ledger_check1,
  drop constraint if exists party_room_gift_earnings_ledger_check2;
alter table public.party_room_gift_earnings_ledger
  add constraint party_room_gift_earnings_host_27
    check (host_gems = floor(gross_gems::numeric * 0.27)::bigint),
  add constraint party_room_gift_earnings_platform_73
    check (platform_gems = gross_gems - floor(gross_gems::numeric * 0.27)::bigint);
