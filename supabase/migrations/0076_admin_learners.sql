-- Admin console, phase 2 (docs/roadmap/R31-ADMIN-REBUILD-PLAN.md). Run once in the Supabase SQL editor. Safe to run again.
-- Support notes on a learner. Append-only: a wrong note is answered with a new one.
-- (Plans, credits, bans and approvals use tables that already exist; the daily cap is counted from admin_audit_log.)

create table if not exists public.admin_notes (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  learner uuid not null references auth.users(id) on delete cascade,
  author uuid not null,
  body text not null check (char_length(body) between 3 and 2000)
);
create index if not exists admin_notes_learner on public.admin_notes (learner, created_at desc);
alter table public.admin_notes enable row level security;
revoke all on public.admin_notes from anon, authenticated;
