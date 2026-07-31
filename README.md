# AscendMe

**Build wealth, strengthen your health & wellness, and deepen your relationships.**

AscendMe is a self-development platform built around three pillars — **Wealth**, **Health**, and **Relationships** — each delivered as a structured 90-day Blueprint. Pre-launch founding members can join the complete Ascend Membership or any individual Blueprint.

> **Status:** Pre-launch. Founding memberships are open. Blueprint content behind the paywall is being authored.

---

## Tech stack

- **Next.js 16.2** (App Router, Turbopack) — *this is a heavily customized Next version; before writing Next code, read the relevant guide in `node_modules/next/dist/docs/` (see [`AGENTS.md`](./AGENTS.md)).*
- **React 19**, **TypeScript 5** (strict)
- **Tailwind CSS 4** + `class-variance-authority` for the design system
- **Supabase** — auth (`@supabase/ssr`) + Postgres `orders` table
- **Payments** — Stripe, PayPal (live processors) + Pioneer and Bank Transfer (manual reconciliation)
- **Framer Motion** for motion, **lucide-react** for icons, **Base UI** primitives

## Getting started

```bash
npm install
cp .env.local.example .env.local   # then fill in your values
npm run dev
```

Open http://localhost:3000.

### Environment variables

Copy `.env.local.example` to `.env.local` and fill in what you need. Only **Supabase** is required to run auth:

| Variable | Required for | Notes |
|----------|-------------|-------|
| `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Auth | public, safe in browser |
| `SUPABASE_SERVICE_ROLE_KEY` | Orders / admin / webhooks | **server only — never prefix `NEXT_PUBLIC_`** |
| `ADMIN_EMAIL` | `/admin/orders` access | the single email allowed to view/fulfill orders |
| `STRIPE_SECRET_KEY`, `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`, `STRIPE_WEBHOOK_SECRET` | Stripe | webhook secret from Stripe dashboard |
| `NEXT_PUBLIC_PAYPAL_CLIENT_ID`, `PAYPAL_CLIENT_SECRET`, `PAYPAL_WEBHOOK_ID`, `NEXT_PUBLIC_PAYPAL_ENV` | PayPal | env = `sandbox` or `live` |
| `PIONEER_PAY_LINK` | Pioneer (manual) | redirect URL buyers use to pay |
| `BANK_ACCOUNT_DETAILS` | Bank Transfer (manual) | free-text bank details shown to the buyer |

Payment providers are **optional** — any unconfigured provider is silently hidden from the checkout page rather than crashing (see `lib/payments/config.ts`). When you start filling in keys, run `npm run check:secrets` before every deploy: it fails the build (exit 1) if any value still contains a `PASTE_…_HERE` placeholder — the same placeholder that would otherwise surface a broken provider and crash at runtime (e.g. PayPal's SDK refusing a bogus client-id). It also scans the production client bundle to confirm the Supabase service-role key never ships to the browser.

## Database

Run the orders migration once in your Supabase SQL editor — paste `supabase/orders.sql` and run it. It creates the `orders` table with Row Level Security (users read/insert their own rows; only the service role can mark an order paid).

## Project structure

```
app/
  auth/              # login, signup, callback
  checkout/          # /checkout/[productId], success, pending
  dashboard/         # protected dashboard (server-side getUser guard)
  admin/orders/      # owner-only order reconciliation (ADMIN_EMAIL-gated)
  api/checkout/      # stripe, paypal, pioneer, bank route handlers
  api/webhooks/      # stripe, paypal webhook receivers
  page.tsx           # landing: hero, pillars, features, founding, pricing, faq, cta
components/
  marketing/         # landing sections
  checkout/          # PayPal Smart Buttons
  dashboard/         # SignOutButton
  ui/                # design-system primitives (Button, Card, etc.)
lib/
  auth/actions.ts    # signIn / signUp / signOut server actions
  payments/config.ts # provider config + graceful degradation
  orders.ts          # order persistence (Supabase)
  stripe/server.ts   # server-only Stripe client
  supabase/          # server, client (browser), admin (service role) clients
config/              # site, navigation, design-system, seo, footer, theme
data/                # products + marketing content (single source of truth)
supabase/orders.sql  # the orders table migration
docs/                # ARCHITECTURE.md, DECISIONS.md, ROADMAP.md, TASKS.md
```

## Scripts

- `npm run dev` — dev server (Turbopack)
- `npm run build` — production build
- `npm run start` — serve the production build
- `npm run lint` — ESLint
- `npm run check:secrets` — blocks deploy if `.env.local` has a `PASTE_…_HERE` placeholder or the service-role key leaks into the client bundle (run before every deploy; also part of `npm run verify`)
- `npm run verify` — `typecheck` → `lint` → `build` → `check:secrets` (full pre-merge / pre-deploy gate)

## Payments — how it works

Checkout flows from the pricing cards, CTA, and dashboard Blueprint cards → `/checkout/[productId]`, which lists only the providers you've configured.

- **Stripe** — `/api/checkout/stripe` creates a Checkout Session, redirects to Stripe, returns to `/checkout/success`; `/api/webhooks/stripe` verifies the signature and marks the order paid on `checkout.session.completed`.
- **PayPal** — `components/checkout/PayPalButtons` (Smart Buttons) → `/api/checkout/paypal` (create + capture against the REST API); `/api/webhooks/paypal` verifies the transmission signature.
- **Pioneer / Bank Transfer** — manual flows that write a `pending` order with a reference code; the owner reconciles them at `/admin/orders`.

The admin page lists all orders and exposes a "Mark paid" action. The admin gate checks the logged-in user's email against `ADMIN_EMAIL` (server-side, case-insensitive). This is a simple pre-launch gate, not a full roles system.

### Resilience

Payments survive transient failure — a provider 429, a 502, or a brief network blip no longer drops a webhook or duplicates a charge:

- **Outbound retry** (`lib/security/retry.ts`) — `withRetry` wraps PayPal's raw `fetch` calls (token, create-order, capture, webhook-verify) with bounded exponential backoff + jitter, honoring `Retry-After` and retrying only on `[408,429,500,502,503,504]`. Non-retryable 4xx surface immediately.
- **Stripe idempotency** — `checkout.sessions.create` is keyed by the DB `orderId`, so a post-blip SDK retry reuses the same Session instead of creating a duplicate. On a thrown Stripe error the buyer is redirected back with an `?error=` message, not a 500.
- **PayPal webhook redelivery** — a `markOrderPaid` failure returns `500` so PayPal redelivers the event; redelivery is safe because `markOrderPaid` only updates rows still at `status='pending'`. The webhook's own outbound calls also run through `withRetry`.

See `docs/ARCHITECTURE.md` → *Resilience* for the full model.

## License

All rights reserved. This is closed-source commercial software. Contact the repository owner regarding use, licensing, or contributions.
