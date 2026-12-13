# Plan ids and database rename (Start / Rank / Topper), 13 Dec 2026

Owner decision: rename everything, including the database. Display names are already Start / Rank / Topper everywhere.

Why it is staged: `apply_paid_order` and the referral, leaderboard and avatar functions in Supabase compare the stored text `'plus'` / `'pro'` and read the order's plan id with `like 'plus%'`. If the app started sending `rank_monthly` before those functions know the word, a paid Rank order would be recorded as Topper.

1. **Done (13 Dec):** reading is tolerant. `normTier()` and `normPlanId()` in `lib/billing/plans.ts`; `getEntitlement` in `lib/billing/server.ts` accepts `rank`/`topper` as well as `plus`/`pro`. Writing still uses the old ids, so nothing changes today.
2. **Next (owner-run migration, to be written and reviewed together):** widen the `entitlements.plan` check, redefine `apply_paid_order` (0063 version), `grant_pro_days_tier` and `apply_queued_plan_days` (0065), the active-tier helper and avatar trigger (0020), the leaderboard tier view (0023), and the Pro check (0026), each accepting both spellings; then convert stored rows (`entitlements.plan`, `orders.plan_id`, `bonus_plan_days.tier`).
3. **Then:** switch the code to write the new ids (one flag), rename the `Tier` union and `PlanId` strings, remove the old spellings after a week.

Nothing in step 2 should be run without a fresh backup and a test order in Razorpay test mode.
