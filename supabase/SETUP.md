# Flaur Bee Houses Supabase setup

This project uses Supabase for house listings, private images, contact and trade-request messages, administrator membership, rate limiting, and shop availability. Visitors do not need accounts or profiles. The migrations create or extend the required schema without dropping existing tables or records.

## 1. Apply the schema and RLS

Run every migration in timestamp order with the Supabase CLI after linking the project:

```powershell
supabase login
supabase link --project-ref ixyjtjjlrctbkjltfohz
supabase db push
```

Alternatively, run the files in `migrations/` in timestamp order in the Supabase SQL Editor:

1. `20261214010000_public_admin.sql`
2. `20261214020000_message_only.sql`
3. `20261215000000_shop_settings.sql`

The first creates a private `flaur-house-images` Storage bucket. Do not make that bucket public. The second safely revokes access to an old comments table if an earlier migration was already applied; it does not delete any existing rows. The third creates the singleton shop-status row and its public-read/admin-write RLS policies.

The policies allow anonymous reads of published houses and their images. Anonymous table writes are not granted; contact forms use the server-side function below. House mutations, message management, and image uploads/deletes require an authenticated user listed in `public.admin_users`.

The `shop_settings` row is readable by visitors but only an authenticated user authorized by `public.is_fbh_admin()` can insert or update it. It starts as `offline`; an administrator can change the status and note from `${VITE_ADMIN_PATH}/dashboard`. The public badge polls for updates every 30 seconds; Realtime publication setup is not required.

## 2. Deploy public submissions

Install and authenticate the Supabase CLI, then deploy the Edge Function:

```powershell
supabase functions deploy public-submissions
```

The function is configured with JWT verification disabled because visitors do not sign in. It validates contact messages and trade requests, uses a hidden honeypot, rate-limits submissions by a salted IP hash (4 per hour combined), and writes with the server-only service role. Trade requests contain house IDs and quantities only; the function fetches each house's current published status, availability, and price from Supabase before storing the request in the private `contact_messages` table. Supabase supplies `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` to Edge Functions; never put the service-role key in `.env.local`, frontend code, or a `VITE_` variable.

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

Sign in at `${VITE_ADMIN_PATH}/login`. Admin sessions are scoped to the current browser tab and normally require a new sign-in after the tab is closed; browser session-restore or duplicated-tab behavior can vary. The browser stores a session token, not the password. Admin routes also check the membership table, while database and Storage policies enforce authorization independently. For stronger protection, enable multi-factor authentication for the owner account in Supabase Auth and use a unique, strong password.

## 4. Public client configuration

`.env.local` contains the Supabase URL and publishable client key, which are intended for the browser, and `VITE_ADMIN_PATH`, which controls whether admin routes are registered. Set the same `VITE_ADMIN_PATH` in your hosting provider's build environment before deploying. It is included in the public frontend build and is not a security secret. These values can be documented in `.env.example` without putting private local settings in source control. After changing them, restart `npm run dev`. The project starts with no listings, so add and publish houses at `${VITE_ADMIN_PATH}/houses/add` after the owner has admin access.

The visitor cart is stored in browser `localStorage` under `flaur_bee_cart`. Visitors do not need accounts. The cart submits a trade request for owner follow-up; it does not place an order, charge visitors, or process payments.

## 5. Permission smoke tests

After applying the migration and deploying the function:

1. Open `/`, `/houses`, `/contact`, and `/About` in a signed-out browser; none should require login.
2. Add and publish a house in `${VITE_ADMIN_PATH}/houses/add`; verify it appears in the public gallery and its detail page.
3. Add a published, available house to the cart; verify repeated adds increase quantity, quantity stays between 1 and 10, and the cart restores after refresh. Test remove and clear.
4. Submit a trade request while signed out; verify the cart clears only on success and the formatted request appears only in `${VITE_ADMIN_PATH}/messages`. Change a listing to unavailable or delete it before submission; the server must reject the request and preserve the cart.
5. Submit a contact message while signed out; verify the required email and safety notice, then confirm the message appears only in the private `${VITE_ADMIN_PATH}/messages` inbox.
6. Open `${VITE_ADMIN_PATH}/dashboard` while signed out; it should redirect to `${VITE_ADMIN_PATH}/login`.
7. Try invalid credentials at `${VITE_ADMIN_PATH}/login`; sign-in must fail. A valid Auth user absent from `admin_users` must also be rejected.
8. With the owner account, edit/delete a listing and its images, update shop status, and read/delete messages. Verify the public badge updates after its polling interval.
9. Using the public key in a signed-out client, verify draft house reads, direct message table inserts, shop-status updates, Storage uploads, and deletes are denied. Public queries should only return published houses, and the status row should be readable but not writable.

The website's public signup/login screens were removed. The admin interface is not linked from public navigation.
