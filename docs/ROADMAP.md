# AscendMe — Roadmap

> Pre-launch. The engineering is ahead of the product: checkout, auth, orders, and payments resilience are done; the **Blueprint content** that members actually pay for is not. The roadmap is sequenced so the platform earns trust before it adds revenue/engagement surfaces.

Statuses: ✅ done · 🚧 in progress · ⛔ next · 💤 deferred (named, not hidden)


## Now / next

- ⛔ **Ship the Wealth Blueprint content.** The first 90-day Blueprint behind the paywall. Until this exists, the paid product is a promise. *(corresponds to the data/products content layer scaffolded on feat/blueprints-content)*
- ⛔ **Health Blueprint, then Relationships Blueprint.** Complete the three-pillar set in that order.


## Founding retention

- 🚧 **Welcome / member home (`/dashboard`).** Landing surface states honestly what a member owns and that they co-build Edition 1. Scaffolded; matures as members exist.
- 🚧 **Email hook.** Opt-in for progression updates; data shape lives in Supabase. **No ESP bolt-on until there are members to email** — premature automation is debt.
- ⛔ **Honest delivery cadence UI.** "Access unlocks as each Blueprint ships" — convert the wait into belonging.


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
