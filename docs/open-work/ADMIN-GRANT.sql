-- Make ONE account an admin. Owner runs this in the Supabase SQL editor.
-- 1) Replace PUT_THE_ADMIN_EMAIL_HERE with the account email (inside the quotes). Do not commit the edited file.
-- 2) Press Run. Expect "1 row" from the last select.
insert into public.admin_users (user_id)
select id from auth.users where email = 'PUT_THE_ADMIN_EMAIL_HERE'
on conflict do nothing;

select count(*) as admins from public.admin_users;
