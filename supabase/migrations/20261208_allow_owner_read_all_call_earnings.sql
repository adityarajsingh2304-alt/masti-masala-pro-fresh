drop policy if exists "Admins read all earnings ledger" on public.host_earnings_ledger;
create policy "Admins and owners read all earnings ledger"
on public.host_earnings_ledger
for select
to authenticated
using (coalesce(auth.jwt()->'app_metadata'->>'role','') in ('admin','owner'));