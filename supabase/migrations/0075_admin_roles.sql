-- Admin console, phase 1 (docs/roadmap/R31-ADMIN-REBUILD-PLAN.md). Run once in the Supabase SQL editor. Safe to run again.
-- Adds roles to the staff list, an append-only audit log, and the table for approval requests (used from phase 2).

alter table public.admin_users add column if not exists role text;
alter table public.admin_users add column if not exists added_by uuid;
alter table public.admin_users add column if not exists last_active_at timestamptz;
-- Everyone already on the list is the owner.
update public.admin_users set role = 'owner' where role is null;
alter table public.admin_users alter column role set not null;
alter table public.admin_users drop constraint if exists admin_users_role_check;
alter table public.admin_users add constraint admin_users_role_check
  check (role in ('owner','admin','editor','checker','support','marketer','viewer'));

-- The last owner can never be removed or demoted.
create or replace function public.admin_keep_one_owner() returns trigger language plpgsql security definer set search_path = public as $$
begin
  if old.role = 'owner' and (tg_op = 'DELETE' or new.role <> 'owner')
     and not exists (select 1 from public.admin_users where role = 'owner' and user_id <> old.user_id) then
    raise exception 'last_owner';
  end if;
  if tg_op = 'DELETE' then return old; end if;
  return new;
end $$;
drop trigger if exists admin_keep_one_owner on public.admin_users;
create trigger admin_keep_one_owner before update or delete on public.admin_users
  for each row execute function public.admin_keep_one_owner();

create table if not exists public.admin_audit_log (
  id bigint generated always as identity primary key,
  at timestamptz not null default now(),
  actor uuid not null,
  actor_role text not null,
  action text not null,
  target uuid,
  detail jsonb not null default '{}'::jsonb,
  reason text
);
create index if not exists admin_audit_log_at on public.admin_audit_log (at desc);
alter table public.admin_audit_log enable row level security;
revoke all on public.admin_audit_log from anon, authenticated;

-- Append-only, for the server too.
create or replace function public.admin_audit_append_only() returns trigger language plpgsql as $$
begin raise exception 'audit_log_is_append_only'; end $$;
drop trigger if exists admin_audit_append_only on public.admin_audit_log;
create trigger admin_audit_append_only before update or delete on public.admin_audit_log
  for each row execute function public.admin_audit_append_only();
drop trigger if exists admin_audit_no_truncate on public.admin_audit_log;
create trigger admin_audit_no_truncate before truncate on public.admin_audit_log
  for each statement execute function public.admin_audit_append_only();

create table if not exists public.admin_approvals (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  expires_at timestamptz not null default now() + interval '48 hours',
  requested_by uuid not null,
  action text not null,
  payload jsonb not null,
  reason text not null,
  status text not null default 'pending' check (status in ('pending','approved','rejected','expired','failed')),
  decided_by uuid,
  decided_at timestamptz,
  note text,
  check (decided_by is null or decided_by <> requested_by)
);
create index if not exists admin_approvals_pending on public.admin_approvals (status, created_at desc);
alter table public.admin_approvals enable row level security;
revoke all on public.admin_approvals from anon, authenticated;
