-- Keep automated test runs out of the admin's numbers. Safe to run more than once. Nothing is destroyed:
-- old test events are moved to events_test (move them back with: insert into events select * from events_test).

-- Accounts that are only used for testing. Add a row here to hide another one.
create table if not exists public.analytics_hidden (user_id uuid primary key);
alter table public.analytics_hidden enable row level security;
revoke all on public.analytics_hidden from anon, authenticated;
insert into public.analytics_hidden (user_id) values ('56f46616-5097-485b-b411-191f68a40d33') on conflict do nothing;

-- Everyone left out of learner numbers: staff and test accounts.
create or replace view public.admin_hidden as
  select user_id from public.admin_users union select user_id from public.analytics_hidden;
revoke all on public.admin_hidden from public, anon, authenticated;

-- Point the insight functions of 0077 at that list.
do $do$
declare f record; def text;
begin
  for f in select p.oid from pg_proc p join pg_namespace n on n.oid = p.pronamespace
           where n.nspname = 'public' and p.proname in ('admin_activity', 'admin_engagement', 'admin_retention', 'admin_learning')
  loop
    def := pg_get_functiondef(f.oid);
    execute regexp_replace(def, '\madmin_users\M', 'admin_hidden', 'g');
  end loop;
end
$do$;

-- Move every event from a browser that ever signed in with a test account.
create table if not exists public.events_test (like public.events);
alter table public.events_test enable row level security;
revoke all on public.events_test from anon, authenticated;
with moved as (
  delete from public.events where anon_id in (
    select e.anon_id from public.events e join public.analytics_hidden h on h.user_id = e.user_id)
  returning *)
insert into public.events_test select * from moved;
