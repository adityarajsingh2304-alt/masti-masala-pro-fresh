-- Masti Masala Pro pricing policy based on the supplied HiiClub policy screenshots.
-- This is a reference/configuration policy and does not change the separate host/platform ledger split.
create table if not exists public.masti_video_call_rate_policy (
  id text primary key,
  duration_label text not null,
  min_duration_seconds integer not null check (min_duration_seconds >= 0),
  max_duration_seconds integer,
  hiiclub_beans_per_minute integer not null check (hiiclub_beans_per_minute > 0),
  hiiclub_inr_per_minute numeric(8,2) not null check (hiiclub_inr_per_minute > 0),
  extra_inr_per_minute numeric(8,2) not null default 2.30 check (extra_inr_per_minute = 2.30),
  masti_inr_per_minute numeric(8,2) not null,
  gems_per_inr integer not null default 1000 check (gems_per_inr > 0),
  masti_gems_per_minute integer not null,
  policy_source text not null default 'User-supplied HiiClub policy screenshots',
  updated_at timestamptz not null default now(),
  check (max_duration_seconds is null or max_duration_seconds > min_duration_seconds),
  check (masti_inr_per_minute = hiiclub_inr_per_minute + extra_inr_per_minute),
  check (masti_gems_per_minute = round(masti_inr_per_minute * gems_per_inr)::integer)
);
insert into public.masti_video_call_rate_policy
(id,duration_label,min_duration_seconds,max_duration_seconds,hiiclub_beans_per_minute,hiiclub_inr_per_minute,extra_inr_per_minute,masti_inr_per_minute,gems_per_inr,masti_gems_per_minute)
values
('31_120','More than 30 seconds, up to 120 seconds',31,120,8700,8.70,2.30,11.00,1000,11000),
('121_300','More than 120 seconds, up to 300 seconds',121,300,9200,9.20,2.30,11.50,1000,11500),
('301_600','More than 300 seconds, up to 600 seconds',301,600,9500,9.50,2.30,11.80,1000,11800),
('601_plus','More than 600 seconds',601,null,10000,10.00,2.30,12.30,1000,12300)
on conflict (id) do update set
 duration_label=excluded.duration_label,
 min_duration_seconds=excluded.min_duration_seconds,
 max_duration_seconds=excluded.max_duration_seconds,
 hiiclub_beans_per_minute=excluded.hiiclub_beans_per_minute,
 hiiclub_inr_per_minute=excluded.hiiclub_inr_per_minute,
 extra_inr_per_minute=excluded.extra_inr_per_minute,
 masti_inr_per_minute=excluded.masti_inr_per_minute,
 gems_per_inr=excluded.gems_per_inr,
 masti_gems_per_minute=excluded.masti_gems_per_minute,
 updated_at=now();

create table if not exists public.masti_commission_tiers (
  tier_code text primary key,
  tier_name text not null unique,
  source_earnings_label text not null,
  source_earnings_inr numeric(14,2),
  hiiclub_commission_percent numeric(5,2) not null check (hiiclub_commission_percent >= 0 and hiiclub_commission_percent <= 100),
  extra_commission_percentage_points numeric(5,2) not null default 2.00 check (extra_commission_percentage_points = 2.00),
  masti_commission_percent numeric(5,2) not null,
  policy_source text not null default 'User-supplied HiiClub policy screenshots',
  updated_at timestamptz not null default now(),
  check (masti_commission_percent = hiiclub_commission_percent + extra_commission_percentage_points)
);
insert into public.masti_commission_tiers
(tier_code,tier_name,source_earnings_label,source_earnings_inr,hiiclub_commission_percent,extra_commission_percentage_points,masti_commission_percent)
values
('A','Class A','More than ₹10,000',10000,2,2,4),
('B','Class B','₹50,000',50000,4,2,6),
('C','Class C','₹1,00,000',100000,5,2,7),
('D','Class D','₹5,00,000',500000,7,2,9),
('E','Class E','₹9,00,000',900000,8,2,10),
('F','Class F','₹12,00,000',1200000,10,2,12),
('G','Class G','₹18,00,000',1800000,15,2,17)
on conflict (tier_code) do update set
 tier_name=excluded.tier_name,
 source_earnings_label=excluded.source_earnings_label,
 source_earnings_inr=excluded.source_earnings_inr,
 hiiclub_commission_percent=excluded.hiiclub_commission_percent,
 extra_commission_percentage_points=excluded.extra_commission_percentage_points,
 masti_commission_percent=excluded.masti_commission_percent,
 updated_at=now();

alter table public.masti_video_call_rate_policy enable row level security;
alter table public.masti_commission_tiers enable row level security;
drop policy if exists "public can read masti call rate policy" on public.masti_video_call_rate_policy;
create policy "public can read masti call rate policy" on public.masti_video_call_rate_policy for select to anon, authenticated using (true);
drop policy if exists "owner manages masti call rate policy" on public.masti_video_call_rate_policy;
create policy "owner manages masti call rate policy" on public.masti_video_call_rate_policy for all to authenticated using (public.is_masti_owner()) with check (public.is_masti_owner());
drop policy if exists "public can read masti commission tiers" on public.masti_commission_tiers;
create policy "public can read masti commission tiers" on public.masti_commission_tiers for select to anon, authenticated using (true);
drop policy if exists "owner manages masti commission tiers" on public.masti_commission_tiers;
create policy "owner manages masti commission tiers" on public.masti_commission_tiers for all to authenticated using (public.is_masti_owner()) with check (public.is_masti_owner());
grant select on public.masti_video_call_rate_policy, public.masti_commission_tiers to anon, authenticated;
grant insert, update, delete on public.masti_video_call_rate_policy, public.masti_commission_tiers to authenticated;
