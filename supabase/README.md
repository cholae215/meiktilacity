# Supabase setup

The site shows the DOCX-backed places that have real photos in local demo mode until the project URL and public anon key are filled in. Photo-less listings are excluded. Local changes and messages stay in that browser only.

1. Create a Supabase project.
2. In the Supabase SQL Editor, run `schema.sql`, then run `seed.sql`. The seed script adds the 27 photo-backed place records, their six categories, and 11 restaurant/hotel listings. It removes listings without a photo and preserves existing photo-backed edits, so it is safe to rerun.
3. In `js/supabase-config.js`, set `url` to the project URL and `anonKey` to the project's public anon key.
4. In Supabase Authentication settings, disable public sign-ups. Create each administrator account yourself in Authentication → Users.
5. Add the administrator user to the allowlist from the SQL Editor, replacing the email:

   ```sql
   insert into public.admin_users (user_id, email)
   select id, email
   from auth.users
   where lower(email) = lower('admin@example.com')
   on conflict (user_id) do update set email = excluded.email;
   ```

6. Serve the site over HTTPS and test public browsing, contact submissions, and an allowlisted admin login. The catalog displays supplied coordinates as map pins only when a coordinate source is recorded; the DOCX coordinates currently have no verified source URL.

Only the public anon key belongs in the browser config. Never put a service-role key in the site. Row-level security in `schema.sql` allows public reads, restricts catalog edits and inbox access to allowlisted administrators, and allows visitors to submit inquiries. The contact form stores inquiries in Supabase; it does not email an office. Add CAPTCHA or equivalent abuse protection before using it on a public production site.

The local demo administrator is only a convenience for testing on one device; it is not a production authentication system. Use Supabase Auth and the `admin_users` allowlist for a deployed site.
