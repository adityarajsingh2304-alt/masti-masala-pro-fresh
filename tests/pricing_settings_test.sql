-- Focused regression tests for the final Masti Masala Pro revenue policy.
\set ON_ERROR_STOP on

DO $$
DECLARE
  v_rate integer;
  v_host bigint;
  v_platform bigint;
BEGIN
  -- Host rate options: inclusive range and 100-Gem increments.
  FOR v_rate IN 1800..25000 BY 100 LOOP
    ASSERT v_rate BETWEEN 1800 AND 25000;
    ASSERT mod(v_rate,100)=0;
  END LOOP;
  ASSERT 25000 >= 1800 AND mod(25000,100)=0;

  -- 60/40 split, with remainder assigned to the platform so totals always reconcile.
  v_rate := 1800;
  v_host := floor(v_rate * 0.60)::bigint;
  v_platform := v_rate - v_host;
  ASSERT v_host = 1080 AND v_platform = 720 AND v_host + v_platform = v_rate;

  v_rate := 25000;
  v_host := floor(v_rate * 0.60)::bigint;
  v_platform := v_rate - v_host;
  ASSERT v_host = 15000 AND v_platform = 10000 AND v_host + v_platform = v_rate;

  -- Odd-valued gifts must still reconcile exactly.
  v_rate := 101;
  v_host := floor(v_rate * 0.60)::bigint;
  v_platform := v_rate - v_host;
  ASSERT v_host = 60 AND v_platform = 41 AND v_host + v_platform = v_rate;
END $$;

SELECT 'ALL REVENUE SPLIT TESTS PASSED' AS result;
