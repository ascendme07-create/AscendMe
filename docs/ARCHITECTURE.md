# AscendMe ("A") — Architecture

> "Build wealth, strengthen health & wellness, deepen relationships." A is a self-development platform delivered as three 90-day Blueprints (Wealth, Health, Relationships) plus a founding Ascend Membership.
>
> **Guiding principle:** *members don't just pay — they stay.* Every surface exists to convert a one-time founding member into a returning member.

## Status (honest, current)

| Layer | State |
|-------|-------|
| Landing / marketing | ✅ Complete |
| Auth (Supabase SSR) | ✅ Complete — login, signup, dashboard guard, sign-out |
| Checkout (4 providers) | ✅ Complete — Stripe, PayPal, Pioneer, Bank Transfer |
| Orders + admin reconciliation | ✅ Complete |
| **Payments resilience** (retry, idempotency, redelivery) | ✅ Complete this push — `lib/security/retry.ts` + webhook/idempotency hardening |
| **Blueprint content (the product)** | ⚠️ Not yet built (Wealth ships first) |
| Member retention surfaces | ⚠️ Scaffolded this push — welcome home + email hook, no ESP bolt-on yet |
| AI Coach | ❌ Deferred — *not promised* to members (removed from membership highlights) |

The engineering is ahead of the product. The next sprint ships the Wealth Blueprint content; retention matures as members exist.

## Topology

```
Visitor
  └─ Landing (/)  ── pricing cards / CTA ──▶ /checkout/[productId]
                                                    │
       ┌───────────────┬──────────────────┬─────────┴───────────┐
       ▼               ▼                  ▼                     ▼
    Stripe         PayPal           Pioneer (manual)      Bank (manual)
   (hosted)      (Smart Buttons)    pending order         pending order
       │               │
       ▼               ▼
   /api/webhooks/{stripe,paypal}  ─▶  markOrderPaid  ─▶  orders table (Supabase, RLS)
       │               │
       └───────┬───────┘
               ▼
      /checkout/success  ──▶  /dashboard  (member home: founding co-build status + email hook)
```

## Retention model (the part that keeps members)

A one-time payment is not the relationship — it's the start of it. The architecture encodes three hooks, deliberately small:

1. **Welcome / member home (`/dashboard`).** After payment, members land on a page that states honestly what they own now — all three Edition 1 Blueprints, live — and that they are a co-builder of Edition 2. No fabricated completeness.
2. **Email hook (data shape, not an ESP bolt-on).** Members who want progression updates opt in. The shape lives in Supabase (`email_subscribers`-equivalent) and is surfaced through the welcome flow. **No third-party marketing automation is wired until there are members to email** — premature ESP integration is debt.
3. **Honest delivery cadence.** Edition 1 (Wealth, Health, Relationships) ships complete; the membership is positioned as founding co-build of Edition 2, not as an instantly-complete forever product. This converts continued membership into *belonging* — the members who stay are the ones who shape the roadmap.

What we deliberately **do not** build now: forums, gamification, badges-with-no-meaning, AI coach promises, affiliate links before trust exists. These are phase-2 revenue/engagement layers that cheapen a premium product before it earns them.

## Security boundaries

- **Browser-facing keys** (`NEXT_PUBLIC_*`): Supabase URL + anon key, Stripe publishable key, PayPal client id.
- **Server-only secrets**: Supabase service role, Stripe secret + webhook secret, PayPal client secret + webhook id. Never imported into Client Components, never prefixed `NEXT_PUBLIC_`.
- **Service-role client (`lib/supabase/admin.ts`)**: bypasses RLS; used *only* by webhook route handlers and the `ADMIN_EMAIL`-gated admin orders page.
- **RLS on `orders`**: users may read/insert their own rows; only the service role may flip status to `paid`/`refunded`. See `supabase/orders.sql`.
- **Webhook verification**: Stripe signature verified from raw body; PayPal verified via `/v1/notifications/verify-webhook-signature`. Both return 400 on any mismatch.
- **Admin gate**: server-side `getUser()` + case-insensitive `ADMIN_EMAIL` comparison; the reconcile server action re-checks admin before writing.
- **HTTP security headers (`next.config.ts`)**: CSP, `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy`, Permissions-Policy (camera/mic/geo off), HSTS. CSP forbids `'unsafe-eval'` in production (dev only permits it for React 19 error overlays), and locks `script`/`connect`/`frame`/`form-action` to the known origins (self, Stripe, PayPal, Supabase). `form-action` is env-driven: set `NEXT_PUBLIC_SITE_URL` to the production origin (e.g. `https://ascendme.com`) in `.env.local` and it's appended at build time; `localhost` is appended in dev only, so the Stripe 303 to `checkout.stripe.com` never gets blocked on prod the way a leftover hardcoded localhost would.

## Resilience — payments survive transient failure

A payment is fragile by default: a provider 429, a 502, or a 200ms network blip at the wrong moment can either drop a webhook (order stays `pending` forever) or duplicate a checkout session. The resilience layer makes those survivable without changing the success-path code shape.

- **Outbound retry (`lib/security/retry.ts`).** `withRetry` wraps the raw `fetch` calls to PayPal (token, create-order, capture, webhook-verify) with bounded exponential backoff + 0–50% jitter. It honors `Retry-After` (seconds or HTTP-date) as a floor, caps any single delay at 4s, and retries only on `[408,425,429,500,502,503,504]`. Non-retryable 4xx (400/401/403) surface immediately — retrying a bad-token request just burns budget. `rateLimit()` is the *inbound* gate (we respond 429); `withRetry` is the *outbound* survival (we ride out a provider's 429/5xx). Server only — never imported into a Client Component.
- **Stripe idempotency.** `stripe.checkout.sessions.create` is called with an `Idempotency-Key` derived from the DB `orderId` (`Stripe-…`). The Stripe SDK retries 5xx/409 internally, but without a key a post-blip retry could create a *second* Checkout Session — a duplicate, not a replay. With the key, a retried `create` reuses the same Stripe object. On a thrown server-side Stripe error, the route redirects the buyer back to `/checkout/[id]?error=…` instead of 500-ing.
- **PayPal webhook redelivery.** The webhook no longer swallows a `markOrderPaid` failure: it returns `500` so PayPal redelivers the event rather than the order staying `pending`. Redelivery is safe because `markOrderPaid` filters on `status = 'pending'` (`lib/orders.ts`) — a replay after a prior success updates zero rows and no-ops. The webhook's own outbound token/verify calls run through `withRetry`, so a transient 529 from PayPal during verification is backed off, not dropped.
- **Order-row idempotency (DB).** `external_session_id` (Stripe session id / PayPal order id / bank ref) is the natural key: `markOrderPaid` updates only the row matching that id *and* `status = 'pending'`, so the same webhook delivered twice marks paid exactly once.

## Tech choices & why

- **Next.js 16 App Router + Turbopack.** Server Components for auth-gated pages & data fetch; Server Actions for forms; Route Handlers for checkout/webhooks. (This is a customized Next — read `node_modules/next/dist/docs/` before writing Next code; see `AGENTS.md`.)
- **Supabase (auth + Postgres).** Single vendor for identity and the orders store; RLS keeps row-level safety so the service role stays the only privileged writer.
- **Stripe + PayPal hosted.** Minimizes PCI scope and surface; webhooks are the source of truth for `paid`.
- **Pioneer / Bank Transfer modeled as pending orders.** Honest about manual reconciliation; the owner fulfills from `/admin/orders`.
- **Graceful degradation.** Any unconfigured provider is hidden, not crashed (see `lib/payments/config.ts`). The platform runs with zero, one, or all four providers. A `warnOnPlaceholders()` guard fires at boot if any owned env var still holds a `PASTE_…_HERE` value (which would otherwise pass the "is configured" check and crash at runtime), and `npm run check:secrets` fails the build/deploy if any placeholder survives.

## Deferred (named, not hidden)

- Subscriptions / Stripe Customer Portal (leave scope as one-time until pricing changes).
- Tax/VAT, invoicing, refunds UI (refunds happen in provider dashboards).
- Full roles/permissions (admin = single allowed email until scale demands it).
- Affiliate revenue layer — phase 2, after founding trust + distribution exist. FTC-compliant disclosure will be wired if/when added.
- Blueprint content itself — the next sprint ships the Wealth Blueprint.
