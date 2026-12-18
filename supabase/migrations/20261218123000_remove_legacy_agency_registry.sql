-- Remove the obsolete agency-named owner host register RPC.
-- Direct host management and the owner earnings register remain available.
drop function if exists public.owner_host_agency_register();
