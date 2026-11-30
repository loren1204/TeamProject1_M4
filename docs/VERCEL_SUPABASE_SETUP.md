# Vercel + Supabase account setup

The web application uses its own Supabase email/password authentication. Visitors do not need a ChatGPT account.

## Vercel

Import the GitHub repository using **web** as the root directory. Framework: Vite. Build: `npm run build`. Output: `dist`. Install: `npm ci`.

Set these build environment variables in Production and Preview:

- `VITE_SUPABASE_URL`: your project's API URL.
- `VITE_SUPABASE_PUBLISHABLE_KEY`: the public publishable key. Never use a service-role or secret key in a `VITE_` variable.
- `VITE_ENABLE_DEMO=false`: require account sign-in. Optional true enables a clearly separate sample-data demonstration.
- `VITE_ENABLE_PROJECT_DEMO=true`: the current team demonstration setting. Every signed-in account can switch between Student and Instructor. Sign-in remains required when `VITE_ENABLE_DEMO=false`.

Redeploy after changing a Vite environment variable, since it is embedded at build time.

## Supabase

Apply `supabase/migrations/202611060001_profiles.sql` once to a new project. It creates an owner-only profile table and an automatic sign-up profile trigger. Passwords stay in Supabase Auth, never in application tables.

In Authentication → URL Configuration, set Site URL to the final production Vercel URL and allow these exact redirects:

- `https://YOUR_PRODUCTION_DOMAIN/`
- `https://YOUR_PRODUCTION_DOMAIN/?mode=recovery`

For local development, also allow `http://localhost:5173/` and `http://localhost:5173/?mode=recovery`.

Keep email confirmation enabled. Configure your own SMTP provider when appropriate for sending production confirmation/reset messages. The application handles login failures, confirmation notices, password-reset requests, recovery sessions, password matching, and local-session sign-out.

New sign-ups are students. An administrator may set `app_metadata.role` to `instructor` using Supabase's trusted Admin API or an approved administrative process. Client-editable `user_metadata` never grants instructor access. The profile table does not expose a writable role column.

## Finding the instructor portal

Both portals ship in the same `web/` application. After signing in, use **Instructor portal** in the top bar, then **Student portal** to return. For this project demo, `VITE_ENABLE_PROJECT_DEMO=true` allows all signed-in team members to demonstrate both workspaces regardless of their account role. The banner identifies this mode. Teaching settings, assignments, materials, and analytics remain per-account browser-local sample workflows. This UI capability does not assign a Supabase role, grant database permissions, or change backend authorization.

For a future deployment with real instructor-only course data, set `VITE_ENABLE_PROJECT_DEMO=false` and redeploy. Instructor accounts can then switch between both workspaces; student accounts see an access explanation. Changing a profile name or editing browser storage does not grant an authenticated instructor role.

The administrator must assign the exact account using trusted `app_metadata.role = "instructor"`, then the user must sign out and sign back in to refresh their session. Do not place an Admin API key in the browser or expose a self-service role upgrade.

When `VITE_ENABLE_DEMO=true`, the sign-in screen also offers separate Student and Instructor demos. Direct demo entry links are `/?demo=student` and `/?demo=instructor`. These links only work when demos are enabled and use isolated sample state, never authenticated account workspace storage. With demos disabled, a query string cannot bypass sign-in or grant an instructor role.

The earlier Sites-hosted copy and the GitHub/Vercel application are separate publications. For the GitHub-connected version, use https://kaizen-instruct-ai.vercel.app/ and deploy from `loren1204/TeamProject1_M4`, root directory `web`.

Course data, teaching settings and analytics remain prototype local/sample workflows. New tutor replies use the server-side NRP adapter when configured; see `web/README.md` for NRP secrets and integration limits. Account identity is real; workspace state is isolated per authenticated user in this browser. Future shared course data must use authenticated backend checks and appropriate course-level RLS.

