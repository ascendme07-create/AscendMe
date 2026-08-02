# AscendMe Ecosystem — integration architecture

> AscendMe is the **host platform**. Satellite apps (EltrackMe first) are
> elite-tier products *on* it — reached through a defined access protocol,
> sharing identity and billing, not loose outbound links. This is the "empire"
> design: one Supabase project, one `orders` table, many apps.

## Why a shared-platform model

A new app built standalone = a new signup, a new bill, a new identity. That's
not an empire — that's a portfolio of isolated products. The integration
decision: **one identity + one billing across every app**, so a founding member
of AscendMe is, by construction, a member of EltrackMe (and every future app).

## The three seams (in order of how real they are)

### 1. Shared identity — Supabase auth (live today, cross-app capable)
- `lib/supabase/server.ts` reads `NEXT_PUBLIC_SUPABASE_URL` + `_ANON_KEY` from
  the cookie session. AscendMe and EltrackMe point at the **same Supabase
  project** → the same `auth.users` table → one user, one session.
- **Today:** AscendMe-only cookie (single domain).
- **To make it cross-domain (when EltrackMe ships on its own domain):** set the
  Supabase auth cookie `domain` to the shared parent (e.g. `.ascendme.com`),
  *or* use Supabase's cross-subdomain / SSO flow. The seam is already the cookie
  factory in `lib/supabase/server.ts` — one config change, no code rewrite.

### 2. Shared billing — the `orders` table (live, the source of truth)
- `lib/orders.ts` writes/reads `orders` keyed by `product_id` + `status='paid'`.
- A blueprint gate reads `getOrdersForUser` → entitled by `membership` or
  `{pillar}-blueprint`. The **same** read governs the ecosystem:
  `lib/ecosystem/access.ts::entitledEcosystemApps(userId)` reads the same paid
  rows and maps each app's `entitlement` product id to access.
- Today's contract: a paid **`membership`** row opens **EltrackMe**
  (`entitlement: "membership"` in `data/ecosystem/apps.ts`). When an app later
  gets its own SKU, that's one new product + one registry field, not a rewire.

### 3. Access protocol — `AppAccess` (model in place, upgrade path reserved)
`data/ecosystem/apps.ts` `AppAccess`:
- `"hosted-link"` — today: outbound link to the app's own domain. EltrackMe's
  current shape.
- `"embedded"` — future: an `<iframe>` mounted at `/apps/[id]` (route reserved).
- `"sso"` — future: cross-domain session into the app (seam #1 turned on).

These are **fields**, not promises: flipping EltrackMe from `hosted-link` to
`embedded`/`sso` is a registry edit + the reserved route, not a rebuild.

## Where the integration shows up today (wired, not mocked)

- **Registry:** `data/ecosystem/apps.ts` — EltrackMe with `entitlement`,
  `domain`, `access` fields + `entitledApps()` mapper.
- **Entitlement helper:** `lib/ecosystem/access.ts` —
  `entitledEcosystemApps(userId)` (for lists) + `canAccessApp(userId, appId)`
  (hard yes/no for a future per-app route).
- **Member home:** `app/dashboard/page.tsx` — renders the ecosystem with honest
  per-app state from the shared orders:
  - live + entitled → **Open** (links out via `app.href`)
  - entitled + coming-soon → **"You're first — coming soon"**
  - not entitled → **"Included with membership"** (surfaces the unlock)
- **Landing:** `components/marketing/ecosystem/Ecosystem.tsx` — the public
  "empire" frame; coming-soon apps render inert (no fake "try now").

## Honest-state rule (load-bearing)

A gated-but-unshipped app **never** says "Open" or "live." Entitlement +
status are separate: you can be *entitled* to EltrackMe (you paid) while it's
*coming-soon* (it hasn't shipped). The dashboard says exactly that. This is the
same honesty the Blueprint routes use (`status !== "available"` → "shipping").

## What "complete" means today vs. what's reserved

- **Complete now:** shared-identity ready (cookie seam), shared-billing live
  (orders → app access via the helper), registry-as-contract, dashboard +
  landing surfaces, honest framing.
- **Reserved for when EltrackMe ships a real surface:**
  1. Flip `data/ecosystem/apps.ts` EltrackMe: `status` → `"live"`,
     `access` → `"hosted-link"` (or `"embedded"`), `href` → real URL.
  2. (Optional SSO) widen the Supabase cookie `domain` in `lib/supabase/server.ts`.
  3. (Optional embed) add `app/apps/[id]/page.tsx` mounting the iframe.
  None of these are rewrites — they're the seams this doc exists to document.

## Adding the Nth app

One object in `data/ecosystem/apps.ts`: id, name, tagline, `entitlement`
(product id that opens it; today reuse `"membership"`, or add a SKU),
`access`, `href`, `gradient`. It then appears on the landing `Ecosystem` and
the dashboard automatically — the architecture carries it; no new plumbing.
