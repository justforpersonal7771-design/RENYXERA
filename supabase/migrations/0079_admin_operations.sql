-- Admin console, phases 5 to 8 (docs/roadmap/R31-ADMIN-REBUILD-PLAN.md). Run once in the Supabase SQL editor. Safe to run again.
-- Adds feature switches, announcements, saved campaign links, the last run of each background job, app errors and the health figures.
-- Every table is closed to browsers: only the server (service role) reads and writes them.

create table if not exists public.app_switches (
  key text primary key check (key in ('ai','checkout','battles','social')),
  off boolean not null default false,
  note text check (char_length(note) <= 300),
  updated_at timestamptz not null default now(),
  updated_by uuid
);

create table if not exists public.announcements (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  body text not null check (char_length(body) between 3 and 200),
  link text check (link is null or (link like '/%' and link not like '//%' and char_length(link) <= 200)),
  paper text,
  audience text check (audience in ('free','paid')),
  ends_at timestamptz not null,
  status text not null default 'draft' check (status in ('draft','live','off')),
  created_by uuid not null,
  published_by uuid
);
create index if not exists announcements_live on public.announcements (status, ends_at desc);

create table if not exists public.campaigns (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  name text not null check (char_length(name) between 3 and 80),
  source text not null check (source ~ '^[a-z0-9_-]{1,40}$'),
  medium text not null default '' check (medium ~ '^[a-z0-9_-]{0,40}$'),
  campaign text not null check (campaign ~ '^[a-z0-9_-]{1,40}$'),
  created_by uuid not null,
  unique (source, medium, campaign)
);

-- One row per job, overwritten on each run, so it never grows.
create table if not exists public.job_state (
  job text primary key,
  last_at timestamptz not null default now(),
  ok boolean not null,
  ms integer not null default 0,
  note text,
  source text not null default 'schedule',
  last_ok_at timestamptz
);

create table if not exists public.app_errors (
  id bigint generated always as identity primary key,
  at timestamptz not null default now(),
  page text not null check (char_length(page) <= 120),
  message text not null check (char_length(message) <= 200)
);
create index if not exists app_errors_at on public.app_errors (at desc);

alter table public.app_switches enable row level security;
alter table public.announcements enable row level security;
alter table public.campaigns enable row level security;
alter table public.job_state enable row level security;
alter table public.app_errors enable row level security;
revoke all on public.app_switches, public.announcements, public.campaigns, public.job_state, public.app_errors from anon, authenticated;

-- Study packs the Owner gives by hand have no paid order behind them (order_id stays empty).
alter table public.study_access alter column order_id drop not null;

-- Size and error figures for the Operations screen.
create or replace function public.admin_health()
returns jsonb
language sql stable security definer set search_path = public as $$
  select jsonb_build_object(
    'db_bytes', pg_database_size(current_database()),
    'tables', (select coalesce(jsonb_agg(jsonb_build_object('name', name, 'bytes', bytes, 'rows', rows) order by bytes desc), '[]'::jsonb) from (
        select c.relname as name, pg_total_relation_size(c.oid) as bytes, greatest(c.reltuples, 0)::bigint as rows
        from pg_class c join pg_namespace n on n.oid = c.relnamespace
        where n.nspname = 'public' and c.relkind = 'r' order by 2 desc limit 8) t),
    'errors_24h', (select count(*) from app_errors where at > now() - interval '24 hours'),
    'ai_24h', (select count(*) from ai_request_log where at > now() - interval '24 hours'),
    'ai_failed_24h', (select count(*) from ai_request_log where at > now() - interval '24 hours' and status in ('error','timeout','quota'))
  );
$$;
revoke all on function public.admin_health() from public, anon, authenticated;
grant execute on function public.admin_health() to service_role;
