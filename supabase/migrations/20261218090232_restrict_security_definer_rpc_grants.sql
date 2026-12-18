-- Restrict SECURITY DEFINER entry points to authenticated callers.
-- Trigger functions remain callable by their installed triggers; clients do not need EXECUTE.
REVOKE ALL ON FUNCTION public.admin_approve_manual_gem_payment(uuid) FROM PUBLIC, anon;
REVOKE ALL ON FUNCTION public.admin_approve_manual_membership_payment(uuid) FROM PUBLIC, anon;
REVOKE ALL ON FUNCTION public.admin_list_manual_gem_payments() FROM PUBLIC, anon;
REVOKE ALL ON FUNCTION public.admin_list_manual_membership_payments() FROM PUBLIC, anon;
REVOKE ALL ON FUNCTION public.admin_list_user_feedback() FROM PUBLIC, anon;
REVOKE ALL ON FUNCTION public.claim_owner_admin_device(text, text) FROM PUBLIC, anon;
REVOKE ALL ON FUNCTION public.enforce_temporary_monetization_pause() FROM PUBLIC, anon;
REVOKE ALL ON FUNCTION public.guard_owner_flag_changes() FROM PUBLIC, anon;
REVOKE ALL ON FUNCTION public.is_masti_owner() FROM PUBLIC, anon;
REVOKE ALL ON FUNCTION public.notify_verified_female_host_welcome() FROM PUBLIC, anon;
REVOKE ALL ON FUNCTION public.send_profile_gift(uuid, text, text) FROM PUBLIC, anon;
REVOKE ALL ON FUNCTION public.submit_manual_gem_payment(text, text) FROM PUBLIC, anon;
REVOKE ALL ON FUNCTION public.submit_manual_membership_payment(text, text) FROM PUBLIC, anon;
REVOKE ALL ON FUNCTION public.submit_user_feedback(text, text) FROM PUBLIC, anon;
REVOKE ALL ON FUNCTION public.submit_user_feedback(text, text, text, date, time without time zone, text) FROM PUBLIC, anon;

-- Preserve required signed-in app and owner RPCs.
GRANT EXECUTE ON FUNCTION public.admin_approve_manual_gem_payment(uuid) TO authenticated;
GRANT EXECUTE ON FUNCTION public.admin_approve_manual_membership_payment(uuid) TO authenticated;
GRANT EXECUTE ON FUNCTION public.admin_list_manual_gem_payments() TO authenticated;
GRANT EXECUTE ON FUNCTION public.admin_list_manual_membership_payments() TO authenticated;
GRANT EXECUTE ON FUNCTION public.admin_list_user_feedback() TO authenticated;
GRANT EXECUTE ON FUNCTION public.claim_owner_admin_device(text, text) TO authenticated;
GRANT EXECUTE ON FUNCTION public.is_masti_owner() TO authenticated;
GRANT EXECUTE ON FUNCTION public.send_profile_gift(uuid, text, text) TO authenticated;
GRANT EXECUTE ON FUNCTION public.submit_manual_gem_payment(text, text) TO authenticated;
GRANT EXECUTE ON FUNCTION public.submit_manual_membership_payment(text, text) TO authenticated;
GRANT EXECUTE ON FUNCTION public.submit_user_feedback(text, text) TO authenticated;
GRANT EXECUTE ON FUNCTION public.submit_user_feedback(text, text, text, date, time without time zone, text) TO authenticated;
