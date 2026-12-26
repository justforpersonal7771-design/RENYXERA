-- Admin insights (R31 phase 4). Safe to run more than once.
-- Numbers are computed live from the real tables, by IST day. Staff accounts are left out of learner numbers.
-- Only the server (service role) may call these; students cannot.

-- One row per AI request, so speed and failures can be seen. No prompt, no answer, no user id.
create table if not exists public.ai_request_log (
  id bigint generated always as identity primary key,
  at timestamptz not null default now(),
  type text not null check (char_length(type) <= 40),
  tier text check (char_length(tier) <= 10),
  status text not null check (status in ('ok', 'cached', 'error', 'timeout', 'quota')),
  ms integer not null check (ms >= 0)
);
create index if not exists ai_request_log_at on public.ai_request_log (at);
alter table public.ai_request_log enable row level security;
revoke all on public.ai_request_log from anon, authenticated;

create index if not exists events_created_at_idx on public.events (created_at);
create index if not exists exam_attempts_started_idx on public.exam_attempts (server_started_at);

-- Who did something on which IST day.
create or replace function public.admin_activity(p_since date)
returns table (user_id uuid, day date)
language sql stable security definer set search_path = public as $$
  select distinct a.user_id, a.day from (
    select user_id, (created_at at time zone 'Asia/Kolkata')::date as day from events where user_id is not null and created_at >= p_since - 1
    union all
    select user_id, (server_started_at at time zone 'Asia/Kolkata')::date from exam_attempts where server_started_at >= p_since - 1
    union all
    select user_id, (client_updated_at at time zone 'Asia/Kolkata')::date from user_records where client_updated_at >= p_since - 1
    union all
    select user_id, (created_at at time zone 'Asia/Kolkata')::date from study_notes where created_at >= p_since - 1
  ) a
  where a.day >= p_since and a.user_id not in (select s.user_id from admin_users s);
$$;

create or replace function public.admin_engagement(p_days int default 30)
returns jsonb
language sql stable security definer set search_path = public as $$
  with p as (select (now() at time zone 'Asia/Kolkata')::date as today, least(greatest(p_days, 1), 365) as n),
  act as (select a.* from p, admin_activity(p.today - greatest(p.n, 30) + 1) a),
  days as (select d::date as day from p, generate_series(p.today - p.n + 1, p.today, interval '1 day') d),
  learners as (select * from profiles where id not in (select user_id from admin_users)),
  att as (select e.*, (e.server_started_at at time zone 'Asia/Kolkata')::date as day from exam_attempts e, p
          where (e.server_started_at at time zone 'Asia/Kolkata')::date > p.today - p.n and e.user_id not in (select user_id from admin_users)),
  ev as (select e.* from events e, p where (e.created_at at time zone 'Asia/Kolkata')::date > p.today - p.n
         and (e.user_id is null or e.user_id not in (select user_id from admin_users)))
  select jsonb_build_object(
    'dau', (select count(distinct user_id) from act, p where day = p.today),
    'wau', (select count(distinct user_id) from act, p where day > p.today - 7),
    'mau', (select count(distinct user_id) from act, p where day > p.today - 30),
    'avg_dau', (select round(count(*)::numeric / 30, 1) from (select distinct user_id, day from act, p where day > p.today - 30) x),
    'accounts', (select count(*) from learners),
    'set_up', (select count(*) from learners where onboarded_at is not null),
    'tests_started', (select count(*) from att),
    'tests_submitted', (select count(*) from att where status = 'submitted'),
    'answered', (select count(*) from exam_responses r join att a on a.id = r.attempt_id
                 where coalesce(cardinality(r.selected_option_ids), 0) > 0 or r.nat_value is not null),
    'daily', (select coalesce(jsonb_agg(jsonb_build_object(
        'day', d.day,
        'active', (select count(distinct user_id) from act where act.day = d.day),
        'tests', (select count(*) from att where att.day = d.day),
        'signups', (select count(*) from learners l where (l.created_at at time zone 'Asia/Kolkata')::date = d.day)
      ) order by d.day), '[]'::jsonb) from days d),
    'features', (select coalesce(jsonb_agg(jsonb_build_object('name', f, 'people', c) order by c desc), '[]'::jsonb) from (
        select 'Took a test' as f, count(distinct user_id) as c from att
        union all select 'Asked the AI', count(distinct anon_id) from ev where event = 'ai_used'
        union all select 'Reviewed a test', count(distinct anon_id) from ev where event = 'review_opened'
        union all select 'Shared or invited', count(distinct anon_id) from ev where event in ('share_clicked', 'invite_shared')
        union all select 'Opened Telegram', count(distinct anon_id) from ev where event = 'telegram_join'
        union all select 'Wrote study notes', count(distinct n.user_id) from study_notes n, p
          where (n.created_at at time zone 'Asia/Kolkata')::date > p.today - p.n and n.user_id not in (select user_id from admin_users)
      ) x),
    'branches', (select coalesce(jsonb_agg(jsonb_build_object('name', b, 'people', c) order by c desc), '[]'::jsonb) from (
        select target_branch as b, count(*) as c from learners group by 1) y)
  );
$$;

create or replace function public.admin_retention()
returns jsonb
language sql stable security definer set search_path = public as $$
  with p as (select (now() at time zone 'Asia/Kolkata')::date as today),
  u as (select id, (created_at at time zone 'Asia/Kolkata')::date as joined from profiles where id not in (select user_id from admin_users)),
  act as (select a.* from p, admin_activity(p.today - 120) a),
  cohorts as (
    select date_trunc('week', u.joined)::date as week, u.id from u, p where u.joined > date_trunc('week', p.today)::date - 7 * 8
  )
  select jsonb_build_object(
    'cohorts', (select coalesce(jsonb_agg(jsonb_build_object('week', c.week, 'size', c.size, 'weeks', c.weeks) order by c.week desc), '[]'::jsonb) from (
        select k.week, count(*) as size,
          (select jsonb_agg(case when k.week + 7 * o <= p.today then
              (select count(distinct a.user_id) from act a join cohorts m on m.id = a.user_id
               where m.week = k.week and a.day >= k.week + 7 * o and a.day < k.week + 7 * (o + 1)) end order by o)
             from p, generate_series(0, 4) o) as weeks
        from cohorts k group by k.week) c),
    'days', (select jsonb_agg(jsonb_build_object('day', n,
        'eligible', (select count(*) from u, p where u.joined <= p.today - n - 1 and u.joined > p.today - 90),
        'returned', (select count(*) from u, p where u.joined <= p.today - n - 1 and u.joined > p.today - 90
                     and exists (select 1 from act a where a.user_id = u.id and a.day = u.joined + n))) order by n)
      from unnest(array[1, 7, 30]) n),
    'paid', (select count(*) from entitlements where plan <> 'free' and (valid_until is null or valid_until > now())
             and user_id not in (select user_id from admin_users)),
    'paid_quiet', (select count(*) from entitlements e, p where e.plan <> 'free' and (e.valid_until is null or e.valid_until > now())
             and e.user_id not in (select user_id from admin_users)
             and not exists (select 1 from act a where a.user_id = e.user_id and a.day > p.today - 7))
  );
$$;

create or replace function public.admin_learning(p_days int default 30)
returns jsonb
language sql stable security definer set search_path = public as $$
  with p as (select (now() at time zone 'Asia/Kolkata')::date as today, least(greatest(p_days, 1), 365) as n),
  att as (select e.* from exam_attempts e, p where e.status = 'submitted'
          and (e.server_started_at at time zone 'Asia/Kolkata')::date > p.today - p.n and e.user_id not in (select user_id from admin_users)),
  r as (select x.question_id, x.awarded, x.time_spent_seconds,
          (coalesce(cardinality(x.selected_option_ids), 0) > 0 or x.nat_value is not null) as answered
        from exam_responses x join att a on a.id = x.attempt_id where x.awarded is not null),
  s as (select greatest(0, least(100, 100 * server_score / server_max)) as pct from att where server_max > 0 and server_score is not null),
  m as (select user_id, data->>'subject' as subject, data->>'topic' as topic,
          case when data->>'occurrences' ~ '^[0-9]{1,6}$' then (data->>'occurrences')::int else 1 end as times
        from user_records, p where kind = 'mistake' and not deleted and data->>'topic' is not null
          and (client_updated_at at time zone 'Asia/Kolkata')::date > p.today - p.n and user_id not in (select user_id from admin_users))
  select jsonb_build_object(
    'tests', (select count(*) from att),
    'people', (select count(distinct user_id) from att),
    'avg_pct', (select round(avg(pct), 1) from s),
    'shown', (select count(*) from r),
    'answered', (select count(*) from r where answered),
    'timed', (select count(*) from r where time_spent_seconds > 0),
    'scores', (select jsonb_agg(jsonb_build_object('band', b, 'tests', (select count(*) from s where least(4, floor(s.pct / 20))::int = b)) order by b)
               from generate_series(0, 4) b),
    'subjects', (select coalesce(jsonb_agg(jsonb_build_object('subject', subject, 'answered', a, 'correct', c) order by a desc), '[]'::jsonb) from (
        select q.subject, count(*) as a, count(*) filter (where r.awarded > 0) as c from r join questions q on q.id = r.question_id
        where r.answered group by 1) x),
    'hardest', (select coalesce(jsonb_agg(jsonb_build_object('id', question_id, 'subject', subject, 'topic', topic, 'answered', a, 'correct', c)
                  order by c::numeric / a, a desc, question_id), '[]'::jsonb) from (
        select r.question_id, q.subject, q.topic, count(*) as a, count(*) filter (where r.awarded > 0) as c
        from r join questions q on q.id = r.question_id where r.answered group by 1, 2, 3 having count(*) >= 3
        order by count(*) filter (where r.awarded > 0)::numeric / count(*), count(*) desc, r.question_id limit 20) y),
    'missed', (select coalesce(jsonb_agg(jsonb_build_object('subject', subject, 'topic', topic, 'people', u, 'times', t) order by t desc, u desc), '[]'::jsonb) from (
        select subject, topic, count(distinct user_id) as u, sum(times) as t from m group by 1, 2 order by sum(times) desc limit 15) z)
  );
$$;

create or replace function public.admin_revenue(p_days int default 30)
returns jsonb
language sql stable security definer set search_path = public as $$
  with p as (select (now() at time zone 'Asia/Kolkata')::date as today, least(greatest(p_days, 1), 365) as n),
  o as (select b.*, (coalesce(b.paid_at, b.created_at) at time zone 'Asia/Kolkata')::date as day from billing_orders b, p
        where (coalesce(b.paid_at, b.created_at) at time zone 'Asia/Kolkata')::date > p.today - p.n),
  paid as (select * from o where status = 'paid' and mode = 'live')
  select jsonb_build_object(
    'orders', (select count(*) from paid),
    'paise', (select coalesce(sum(amount_paise), 0) from paid),
    'buyers', (select count(distinct user_id) from paid),
    'discount_paise', (select coalesce(sum(discount_paise), 0) from paid),
    'failed', (select count(*) from o where mode = 'live' and status = 'failed'),
    'unfinished', (select count(*) from o where mode = 'live' and status = 'created'),
    'test_orders', (select count(*) from o where mode = 'test'),
    'plans', (select coalesce(jsonb_agg(jsonb_build_object('plan', plan_id, 'orders', c, 'paise', s) order by s desc), '[]'::jsonb) from (
        select plan_id, count(*) as c, sum(amount_paise) as s from paid group by 1) x),
    'daily', (select coalesce(jsonb_agg(jsonb_build_object('day', d.day, 'paise', (select coalesce(sum(amount_paise), 0) from paid where paid.day = d.day)) order by d.day), '[]'::jsonb)
        from (select g::date as day from p, generate_series(p.today - p.n + 1, p.today, interval '1 day') g) d),
    'active_paid', (select count(*) from entitlements where plan <> 'free' and (valid_until is null or valid_until > now())),
    'ending_7', (select count(*) from entitlements where plan <> 'free' and valid_until > now() and valid_until <= now() + interval '7 days'),
    'ending_30', (select count(*) from entitlements where plan <> 'free' and valid_until > now() and valid_until <= now() + interval '30 days')
  );
$$;

create or replace function public.admin_ai(p_days int default 30)
returns jsonb
language sql stable security definer set search_path = public as $$
  with p as (select (now() at time zone 'Asia/Kolkata')::date as today, least(greatest(p_days, 1), 365) as n),
  l as (select a.*, (a.at at time zone 'Asia/Kolkata')::date as day from ai_request_log a, p where (a.at at time zone 'Asia/Kolkata')::date > p.today - p.n)
  select jsonb_build_object(
    'since', (select min(at) from ai_request_log),
    'requests', (select count(*) from l),
    'cached', (select count(*) from l where status = 'cached'),
    'errors', (select count(*) from l where status in ('error', 'timeout')),
    'quota', (select count(*) from l where status = 'quota'),
    'p50', (select round(percentile_cont(0.5) within group (order by ms)) from l where status = 'ok'),
    'p95', (select round(percentile_cont(0.95) within group (order by ms)) from l where status = 'ok'),
    'types', (select coalesce(jsonb_agg(jsonb_build_object('type', type, 'requests', c, 'cached', h, 'errors', e, 'p50', a, 'p95', b) order by c desc), '[]'::jsonb) from (
        select type, count(*) as c, count(*) filter (where status = 'cached') as h, count(*) filter (where status in ('error', 'timeout')) as e,
          round(percentile_cont(0.5) within group (order by ms) filter (where status = 'ok')) as a,
          round(percentile_cont(0.95) within group (order by ms) filter (where status = 'ok')) as b
        from l group by 1) x),
    'daily', (select coalesce(jsonb_agg(jsonb_build_object('day', d.day, 'requests', (select count(*) from l where l.day = d.day)) order by d.day), '[]'::jsonb)
        from (select g::date as day from p, generate_series(p.today - p.n + 1, p.today, interval '1 day') g) d)
  );
$$;

revoke all on function public.admin_activity(date), public.admin_engagement(int), public.admin_retention(), public.admin_learning(int), public.admin_revenue(int), public.admin_ai(int) from public, anon, authenticated;
grant execute on function public.admin_activity(date), public.admin_engagement(int), public.admin_retention(), public.admin_learning(int), public.admin_revenue(int), public.admin_ai(int) to service_role;
