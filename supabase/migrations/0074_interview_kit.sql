-- Interview kit (STAR stories, introduction, checklists) and mock history, kept per user. Access is through the server (service role) only.
create table if not exists public.interview_kit (
  user_id uuid primary key references auth.users(id) on delete cascade,
  data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);
alter table public.interview_kit enable row level security;
revoke all on public.interview_kit from anon, authenticated;
