-- QA ONLY (not a migration, never run by the deploy). Unlocks every study pack for the QA test account and clears its device list
-- so a headless browser can open the lessons. Run in the Supabase SQL Editor. Safe to re-run. Test account: justforpersonal7774@gmail.com
do $$
declare uid uuid; oid bigint; pk text;
begin
  select id into uid from auth.users where email = 'justforpersonal7774@gmail.com';
  if uid is null then raise exception 'test account not found'; end if;
  -- 1. forget its devices so the "too many new devices this month" cooldown does not apply
  delete from public.device_sessions where user_id = uid;
  -- 2. one test-mode paid order, then access to every pack for a year
  select id into oid from public.billing_orders where user_id = uid and razorpay_order_id = 'QA_UNLOCK_ALL';
  if oid is null then
    insert into public.billing_orders (user_id, plan_id, amount_paise, period_days, razorpay_order_id, status, mode, paid_at)
    values (uid, 'study_qa', 100, 365, 'QA_UNLOCK_ALL', 'paid', 'test', now()) returning id into oid;
  end if;
  foreach pk in array array['os','toc','cn','coa','algo','dm','dbms','dl','pds','cd','maths','apt'] loop
    insert into public.study_access (user_id, pack_id, order_id, valid_until)
    values (uid, pk, oid, now() + interval '365 days')
    on conflict (user_id, pack_id) do update set valid_until = excluded.valid_until, updated_at = now();
  end loop;
end $$;
