# Flaur Bee Houses Supabase setup

The app had no database integration or migrations in the repository. The owner confirmed the project has no existing app tables/data. The migration adds house listings, private images, contact messages, admin membership, and rate-limit schema without dropping tables or records. Visitors do not get accounts or profiles.

## 1. Apply the schema and RLS

Run the migrations with the Supabase CLI after linking the project:

```powershell
supabase login
supabase link --project-ref hmczzjtfysvnrenwbmsb
supabase db push
```

Alternatively, run both `migrations/20261214010000_public_admin.sql` and `migrations/20261214020000_message_only.sql` in the Supabase SQL Editor, in order. The first creates a private `flaur-house-images` Storage bucket. Do not make that bucket public. The second safely revokes access to an old comments table if an earlier migration was already applied; it does not delete any existing rows.

The policies allow anonymous reads of published houses and their images. Anonymous table writes are not granted; contact forms use the server-side function below. House mutations, message management, and image uploads/deletes require an authenticated user listed in `public.admin_users`.

## 2. Deploy public submissions

Install and authenticate the Supabase CLI, then deploy the Edge Function:

```powershell
supabase functions deploy public-submissions
```

The function is configured with JWT verification disabled because visitors do not sign in. It validates each message, uses a hidden honeypot, rate-limits by a salted IP hash (4 messages per hour), and writes with the server-only service role. Supabase supplies `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` to Edge Functions; never put the service-role key in `.env.local`, frontend code, or a `VITE_` variable.

Set a private, random `RATE_LIMIT_SALT` in the Supabase Edge Function secrets before deployment. Keep it out of source control. The function returns an error if this secret is missing.

## 3. Create or authorize the owner account

There is no public admin registration route. If the owner already has an Auth account, use it. Otherwise:

1. In Supabase Dashboard, open **Authentication → Users** and invite/create the owner account.
2. Copy that Auth user's UUID.
3. In the SQL Editor, run the following, replacing the placeholder with that UUID:

```sql
insert into public.admin_users (user_id)
values ('<AUTH_USER_UUID>');
```

The `admin_users` table has no client insert/update/delete policy, so visitors cannot grant themselves admin access. Disable public sign-ups in Supabase Auth settings if they are enabled; owner accounts can still be invited/created from the dashboard.

Sign in at `/admin/login`. Auth sessions persist across refreshes; the browser stores a session token, not the password. Admin routes also check the membership table, while database and Storage policies enforce authorization independently.

## 4. Public client configuration

`.env.local` contains only the Supabase URL and publishable client key. These are intended for the browser. After changing them, restart `npm run dev`. The project starts with no listings, so add and publish houses at `/admin/houses/add` after the owner has admin access.

## 5. Permission smoke tests

After applying the migration and deploying the function:

1. Open `/`, `/houses`, and `/contact` in a signed-out browser; none should require login.
2. Add and publish a house in `/admin/houses/add`; verify it appears in the public gallery and its detail page.
3. Submit a contact message while signed out; verify it appears only in the private `/admin/messages` inbox.
4. Open `/admin/dashboard` while signed out; it should redirect to `/admin/login`.
5. Try invalid credentials at `/admin/login`; sign-in must fail. A valid Auth user absent from `admin_users` must also be rejected.
6. With the owner account, edit/delete a listing and its images, toggle availability, and read/delete messages.
7. Using the public key in a signed-out client, verify draft house reads, direct message table inserts, Storage uploads, and deletes are denied. Public queries should only return published houses.

The website's public signup/login screens were removed. The admin interface is not linked from public navigation.
