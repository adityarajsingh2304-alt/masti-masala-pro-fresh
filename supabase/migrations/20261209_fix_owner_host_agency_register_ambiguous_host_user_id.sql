-- Fix ambiguous OUT parameter reference in owner host agency registry.
-- The function returns a column named host_user_id; all ledger subquery
-- references are now qualified and use explicit aggregate aliases.

CREATE OR REPLACE FUNCTION public.owner_host_agency_register()
RETURNS TABLE(
  host_user_id uuid, host_name text, contact_email text, contact_phone text,
  application_status text, verification_status text, joined_at timestamptz,
  holder_name text, upi_id text, total_call_gems bigint, total_live_gift_gems bigint,
  total_party_gift_gems bigint, total_host_earned_gems bigint,
  total_withdrawal_requested_gems bigint, total_withdrawal_paid_gems bigint,
  total_withdrawal_paid_inr numeric, pending_withdrawal_gems bigint,
  weekly_settlement_paid_inr numeric, weekly_settlement_paid_gems bigint,
  last_payout_at timestamptz, last_payout_reference text
)
LANGUAGE plpgsql
STABLE
SECURITY DEFINER
SET search_path TO 'public','pg_temp'
AS $function$
BEGIN
  IF NOT (
    coalesce(auth.jwt()->'app_metadata'->>'role' IN ('admin','owner'),false)
    OR EXISTS (SELECT 1 FROM public.profiles AS owner_profile
               WHERE owner_profile.id=auth.uid() AND owner_profile.is_owner=true)
  ) THEN
    RAISE EXCEPTION 'Owner access required';
  END IF;

  RETURN QUERY
  SELECT
    h.user_id,
    coalesce(h.display_name,p.display_name,'Host'),
    h.contact_email,
    h.contact_phone,
    h.application_status,
    h.verification_status,
    h.submitted_at,
    hp.holder_name,
    hp.upi_id,
    coalesce(c.total_gems,0),
    coalesce(l.total_gems,0),
    coalesce(pr.total_gems,0),
    coalesce(c.total_gems,0)+coalesce(l.total_gems,0)+coalesce(pr.total_gems,0),
    coalesce(w.requested_gems,0),
    coalesce(w.paid_gems,0),
    coalesce(w.paid_inr,0),
    coalesce(w.pending_gems,0),
    coalesce(ws.paid_inr,0),
    coalesce(ws.paid_gems,0),
    greatest(w.last_paid_at,ws.last_paid_at),
    coalesce(w.last_payment_reference,ws.last_payment_reference)
  FROM public.host_applications AS h
  LEFT JOIN public.profiles AS p ON p.id=h.user_id
  LEFT JOIN public.host_payout_profiles AS hp ON hp.user_id=h.user_id
  LEFT JOIN (
    SELECT he.host_user_id AS agg_host_user_id, sum(he.host_gems)::bigint AS total_gems
    FROM public.host_earnings_ledger AS he GROUP BY he.host_user_id
  ) AS c ON c.agg_host_user_id=h.user_id
  LEFT JOIN (
    SELECT lg.host_user_id AS agg_host_user_id, sum(lg.host_gems)::bigint AS total_gems
    FROM public.host_gift_earnings_ledger AS lg GROUP BY lg.host_user_id
  ) AS l ON l.agg_host_user_id=h.user_id
  LEFT JOIN (
    SELECT pg.host_user_id AS agg_host_user_id, sum(pg.host_gems)::bigint AS total_gems
    FROM public.party_room_gift_earnings_ledger AS pg GROUP BY pg.host_user_id
  ) AS pr ON pr.agg_host_user_id=h.user_id
  LEFT JOIN (
    SELECT wr.host_user_id AS agg_host_user_id,
      sum(wr.requested_gems)::bigint AS requested_gems,
      sum(wr.requested_gems) FILTER (WHERE wr.status='paid')::bigint AS paid_gems,
      sum(wr.paid_amount_inr) FILTER (WHERE wr.status='paid') AS paid_inr,
      sum(wr.requested_gems) FILTER (WHERE wr.status IN ('pending','approved'))::bigint AS pending_gems,
      max(wr.paid_at) FILTER (WHERE wr.status='paid') AS last_paid_at,
      (array_agg(wr.payment_reference ORDER BY wr.paid_at DESC)
        FILTER (WHERE wr.status='paid'))[1] AS last_payment_reference
    FROM public.host_withdrawal_requests AS wr GROUP BY wr.host_user_id
  ) AS w ON w.agg_host_user_id=h.user_id
  LEFT JOIN (
    SELECT ws0.host_user_id AS agg_host_user_id,
      sum(ws0.host_total_gems) FILTER (WHERE ws0.status='paid')::bigint AS paid_gems,
      sum(ws0.payout_amount_inr) FILTER (WHERE ws0.status='paid') AS paid_inr,
      max(ws0.paid_at) FILTER (WHERE ws0.status='paid') AS last_paid_at,
      (array_agg(ws0.payment_reference ORDER BY ws0.paid_at DESC)
        FILTER (WHERE ws0.status='paid'))[1] AS last_payment_reference
    FROM public.host_weekly_settlements AS ws0 GROUP BY ws0.host_user_id
  ) AS ws ON ws.agg_host_user_id=h.user_id
  ORDER BY h.submitted_at DESC;
END;
$function$;

REVOKE ALL ON FUNCTION public.owner_host_agency_register() FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.owner_host_agency_register() TO authenticated;
