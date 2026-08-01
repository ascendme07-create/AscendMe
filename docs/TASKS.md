# AscendMe — Tasks

Operational task list. Owner: the platform operator (you). `Claude`-prefix rows are engineering items.

## Pre-launch — unblock go-live

- [x] Apply `supabase/orders.sql` incl. RLS `status` pin to live Supabase
- [x] Fill real provider keys into `.env.local`; clear all `PASTE_…_HERE` placeholders
- [x] `npm run verify` passes (typecheck → lint → build → check:secrets)
- [x] `form-action` origin is now env-driven: set `NEXT_PUBLIC_SITE_URL` to the production origin in `.env.local` before deploy (localhost is added automatically in dev only)
- [ ] End-to-end proof: live `$0.50` Stripe + PayPal checkout → webhook flips order to `paid`
- [ ] Confirm weighing: each configured provider surfaces on `/checkout/[id]`, unconfigured ones hidden

## This sprint — the product behind the paywall

- [x] Author Blueprint content — all three 90-day systems written (Wealth, Health, Relationships)
- [x] Paywall: `/blueprints/[pillar]` gates on a paid order — `membership` (all 3) or `{pillar}-blueprint` (own pillar)
- [x] Honest Edition-1 copy: success page, dashboard, product highlights, docs reflect all three live (no stale "ships first")
- [ ] Email opt-in surface (data shape in Supabase; no ESP yet)


## Hygiene

- [ ] Investigate 2–8.5 min build-time variance (Windows Defender real-time scan / Turbopack cache) — post-landing-ship
