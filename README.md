# Health & Fitness Tracker

A personal weight-loss/fitness tracker: workout logging (dynamic exercise/set builder), nutrition
logging with an avoid-list checker, weight tracking with auto-generated milestones, a weekly
overview, and a monthly journal. Built to replace an Excel-workbook version of the same tracker.

Stack: Next.js (App Router) + TypeScript, Tailwind + shadcn/ui, Prisma + Postgres, a stateless
signed-cookie passcode gate (no user accounts — single shared PIN). See `DESIGN.md` for the
styling-consistency rules this app follows.

## Local development

1. Install dependencies: `npm install`
2. Start a local Postgres dev server (no separate install needed):
   ```bash
   npx prisma dev -d -n hft
   ```
   Copy the connection string it prints into `.env` as `DATABASE_URL` (see `.env.example`).
3. Set `APP_PASSCODE` and `SESSION_SECRET` in `.env` (any values are fine locally).
4. Push the schema and seed reference data (exercise library, journal prompts, avoid list,
   nutrition target, goal, milestones):
   ```bash
   npx prisma db push
   npx prisma db seed
   ```
5. `npm run dev` and open http://localhost:3000 — log in with your `APP_PASSCODE`.

Useful commands:
- `npx prisma studio` — browse/edit the database directly
- `npx tsc --noEmit` — type-check without building
- `npm run build` — production build (also type-checks)

## Deploying (Vercel + Neon)

1. Push this repo to GitHub.
2. Create a Postgres database — either a standalone [Neon](https://neon.tech) project, or via
   Vercel's **Storage → Postgres** tab (which provisions Neon for you). Copy the connection
   string it gives you.
3. Import the repo into [Vercel](https://vercel.com/new) (or `npx vercel link`).
4. In the Vercel project's **Environment Variables**, set for Production (and Preview):
   - `DATABASE_URL` — from step 2
   - `APP_PASSCODE` — a real passcode (set it here, not in a shared file)
   - `SESSION_SECRET` — a long random string, e.g. `openssl rand -base64 32`
5. Set the build command to `prisma db push && next build` so schema changes apply
   automatically on every deploy (`prisma generate` already runs via the `postinstall` script).
   Prisma 7's config format only wires up a single `DATABASE_URL` — see the note in
   `.env.example` if `db push` ever has trouble against Neon's pooled endpoint.
6. Deploy. On first deploy, run `npx prisma db seed` once (locally, pointed at the production
   `DATABASE_URL`, or via Vercel's CLI) to load the exercise library, journal prompts, avoid
   list, and your goal/milestones.

## Project structure

- `app/(app)/` — the passcode-gated app (dashboard, workouts, nutrition, weight, journal, overview, settings), each page wrapped in the shared `AppShell`
- `app/login/` — the passcode gate
- `proxy.ts` — session-cookie check that gates every route (Next.js 16's "proxy", formerly "middleware")
- `components/ui/` — shadcn primitives; the only building blocks pages use for chrome
- `components/workout/ExerciseSlotBuilder`-equivalent — see `components/workout/workout-day-form.tsx` and its child components for the dynamic exercise/set logging UI
- `prisma/` — schema, seed script, and the seed data transcribed from the old Excel-tracker skill's reference docs
- `lib/` — Prisma client singleton, auth, date helpers, milestone-generation algorithm, nutrition avoid-list matcher

## Skills

`.claude/skills/nutrition-routine/` is an installed Claude Code skill carrying the nutrition
profile this app's defaults are seeded from. The old Excel-generation skill is archived at
`skills/_archive/weight-loss-tracker-skill.skill` — its reference docs were transcribed into
`prisma/seedData/` and it's no longer installed as an active skill.
