# AscendMe — Roadmap

> Pre-launch. The engineering and the Edition 1 content are both done: checkout, auth, orders, payments resilience, and all three 90-day Blueprint curricula. What remains is product hardening (the paywall gates content on real orders this push) and distribution — the pre-launch social/preview work and first paying members.

Statuses: ✅ done · 🚧 in progress · ⛔ next · 💤 deferred (named, not hidden)


## Now / next

- ✅ **Edition 1 Blueprint content is authored** — all three 90-day systems (Wealth, Health, Relationships) are written and render at `/blueprints/[pillar]`. The outstanding work is product, not content: the paywall (built this push), progress tracking, and deep-link lesson routes (post-launch).
- ✅ **Health & Relationships Blueprints.** Complete the three-pillar set — authored.


## Founding retention

- 🚧 **Welcome / member home (`/dashboard`).** Landing surface states honestly what a member owns and that they co-build Edition 1. Scaffolded; matures as members exist.
- 🚧 **Email hook.** Opt-in for progression updates; data shape lives in Supabase. **No ESP bolt-on until there are members to email** — premature automation is debt.
- 🚧 **Honest delivery cadence UI.** Members see all three Edition 1 Blueprints as live; Edition 2 roadmap framing converts continued membership into belonging. (The "ships as each lands" framing is retired — Edition 1 is complete.)


## Phase 2 (after founding trust + distribution exist)

- 💤 Subscriptions / Stripe Customer Portal — stay one-time until pricing changes.
- 💤 Tax/VAT, invoicing, refunds UI — refunds happen in provider dashboards for now.
- 💤 Full roles/permissions — admin stays a single allowed `ADMIN_EMAIL` until scale demands it.
- 💤 Affiliate revenue layer — only after founding trust; FTC-compliant disclosure wired if/when added.
- 💤 AI Coach — **not promised** to members; removed from membership highlights deliberately.


## Launch hardening (pre-launch checklist)

- ✅ `form-action` origin is now env-driven (`NEXT_PUBLIC_SITE_URL`); set it to the production origin in `.env.local` before deploy. localhost is added in dev only.
- ⛔ Run `npm run check:secrets` and confirm the Supabase service-role key never ships to the client bundle.
- ⛔ Apply `supabase/orders.sql` (RLS pin on `status`) to the live database.
- ⛔ End-to-end: a live `$0.50` Stripe and PayPal checkout whose webhook flips the order to `paid`.
