# Brandon Groce — Portfolio Homepage

Next.js 15 + Tailwind v4 + Framer Motion + react-three-fiber. Dark, animated,
single-page portfolio with a horizontal-scroll work section and a 3D
"systems" sphere as the signature visual. Includes a working contact form
that writes to Supabase.

## Run locally

```bash
npm install
cp .env.local.example .env.local   # fill in Supabase values, see below
npm run dev
```

Open http://localhost:3000

## 1. Push to GitHub

```bash
cd brandon-portfolio
git init
git add .
git commit -m "Initial commit"
```

Then on github.com: New repository -> name it (e.g. `brandon-portfolio`) ->
do NOT initialize with a README -> Create.

```bash
git remote add origin https://github.com/<your-username>/brandon-portfolio.git
git branch -M main
git push -u origin main
```

## 2. Set up Supabase

1. Go to supabase.com -> New project. Pick a name, password, and region.
2. Once it's provisioned: SQL Editor -> New query -> paste the contents of
   `supabase/schema.sql` -> Run. This creates the `contact_submissions` table.
3. Project Settings -> API. Copy:
   - Project URL -> `NEXT_PUBLIC_SUPABASE_URL`
   - `anon` `public` key -> `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `service_role` key -> `SUPABASE_SERVICE_ROLE_KEY` (keep this secret,
     server-only, never commit it)

Put these in `.env.local` for local dev (already gitignored).

## 3. Deploy on Vercel

1. Go to vercel.com -> Add New -> Project -> Import your GitHub repo. Vercel
   auto-detects Next.js, no config needed.
2. Before the first deploy (or right after, then redeploy), add the same
   three env vars from step 2 under Project Settings -> Environment
   Variables (Production + Preview).
3. Deploy. Every push to `main` will auto-deploy from here on.
4. Project Settings -> Domains to attach your custom domain when ready.

## Structure

- `src/components/Hero.tsx` — headline + 3D sphere
- `src/components/SystemsSphere.tsx` — the react-three-fiber signature visual
- `src/components/HorizontalWork.tsx` — pinned horizontal-scroll case studies
- `src/components/BrandsMarquee.tsx` — infinite logo/brand strip
- `src/components/About.tsx`, `Footer.tsx` — bio, stats, contact form
- `src/app/api/contact/route.ts` — writes form submissions to Supabase
- `supabase/schema.sql` — table + RLS setup
