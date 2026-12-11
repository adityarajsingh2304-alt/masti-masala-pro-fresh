-- Owner-only read model for weekly settlement beneficiary and payment status.
create or replace function public.owner_weekly_host_settlement_details(p_week_start date)
returns table(
  host_user_id uuid, week_start date, week_end date, host_total_gems bigint,
  payout_amount_inr numeric, status text, payout_method text,
  payout_holder_name text, payout_upi_id text,
  bank_account_holder text, bank_account_last4 text, bank_ifsc text,
  payment_reference text, admin_note text, generated_at timestamptz, paid_at timestamptz
)
language plpgsql security definer set search_path=public
as $$
begin
  if auth.uid() is null or not public.is_masti_owner() then
    raise exception 'Owner access required';
  end if;
  return query
  select s.host_user_id,s.week_start,s.week_end,s.host_total_gems,s.payout_amount_inr,
    s.status,s.payout_method,s.payout_holder_name,s.payout_upi_id,
    s.payout_bank_account_holder,s.payout_bank_account_last4,s.payout_bank_ifsc,
    s.payment_reference,s.admin_note,s.generated_at,s.paid_at
  from public.host_weekly_settlements s
  where s.week_start=p_week_start
  order by s.host_total_gems desc;
end;
$$;
revoke all on function public.owner_weekly_host_settlement_details(date) from public, anon;
grant execute on function public.owner_weekly_host_settlement_details(date) to authenticated;
