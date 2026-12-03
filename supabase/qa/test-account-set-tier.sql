-- QA ONLY (not a migration, never run by the deploy). Puts the QA test account on one tier so the Free / Plus / Pro behaviour of Forge
-- (Plus sees the last 7 days or the 10 newest, Pro sees everything) can be tested with the same account, one tier after another.
-- Run in the Supabase SQL Editor. Safe to re-run. Change the one word on the line marked CHANGE, run, test, then change it and run again.
-- Test account: justforpersonal7774@gmail.com
do $$
declare
  uid uuid;
  tier text := 'plus';   -- CHANGE: 'free', 'plus' or 'pro'
begin
  select id into uid from auth.users where email = 'justforpersonal7774@gmail.com';
  if uid is null then raise exception 'test account not found'; end if;
  if tier not in ('free', 'plus', 'pro') then raise exception 'tier must be free, plus or pro'; end if;
  -- forget its devices so the "too many new devices this month" cooldown does not apply
  delete from public.device_sessions where user_id = uid;
  if tier = 'free' then
    delete from public.entitlements where user_id = uid;
  else
    insert into public.entitlements as e (user_id, plan, valid_until, source, updated_at)
    values (uid, tier, now() + interval '7 days', 'admin', now())
    on conflict (user_id) do update set plan = excluded.plan, valid_until = excluded.valid_until, source = 'admin', updated_at = now();
  end if;
  raise notice 'QA account is now on: %', tier;
end $$;
