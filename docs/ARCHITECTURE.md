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

1. **Welcome / member home (`/dashboard`).** After payment, members land on a page that states honestly what they own now, which Blueprint ships first, and that they are a co-builder of Edition 1. No fabricated completeness.
2. **Email hook (data shape, not an ESP bolt-on).** Members who want progression updates opt in. The shape lives in Supabase (`email_subscribers`-equivalent) and is surfaced through the welcome flow. **No third-party marketing automation is wired until there are members to email** — premature ESP integration is debt.
3. **Honest delivery cadence ("access unlocks as each Blueprint ships").** The membership is positioned as founding co-build, not as an instantly-complete V1. This converts the *wait* into *belonging* — the members who stay are the ones who shaped the roadmap.

What we deliberately **do not** build now: forums, gamification, badges-with-no-meaning, AI coach promises, affiliate links before trust exists. These are phase-2 revenue/engagement layers that cheapen a premium product before it earns them.

## Security boundaries

- **Browser-facing keys** (`NEXT_PUBLIC_*`): Supabase URL + anon key, Stripe publishable key, PayPal client id.
- **Server-only secrets**: Supabase service role, Stripe secret + webhook secret, PayPal client secret + webhook id. Never imported into Client Components, never prefixed `NEXT_PUBLIC_`.
- **Service-role client (`lib/supabase/admin.ts`)**: bypasses RLS; used *only* by webhook route handlers and the `ADMIN_EMAIL`-gated admin orders page.
- **RLS on `orders`**: users may read/insert their own rows; only the service role may flip status to `paid`/`refunded`. See `supabase/orders.sql`.
- **Webhook verification**: Stripe signature verified from raw body; PayPal verified via `/v1/notifications/verify-webhook-signature`. Both return 400 on any mismatch.
- **Admin gate**: server-side `getUser()` + case-insensitive `ADMIN_EMAIL` comparison; the reconcile server action re-checks admin before writing.

## Tech choices & why

- **Next.js 16 App Router + Turbopack.** Server Components for auth-gated pages & data fetch; Server Actions for forms; Route Handlers for checkout/webhooks. (This is a customized Next — read `node_modules/next/dist/docs/` before writing Next code; see `AGENTS.md`.)
- **Supabase (auth + Postgres).** Single vendor for identity and the orders store; RLS keeps row-level safety so the service role stays the only privileged writer.
- **Stripe + PayPal hosted.** Minimizes PCI scope and surface; webhooks are the source of truth for `paid`.
- **Pioneer / Bank Transfer modeled as pending orders.** Honest about manual reconciliation; the owner fulfills from `/admin/orders`.
- **Graceful degradation.** Any unconfigured provider is hidden, not crashed (see `lib/payments/config.ts`). The platform runs with zero, one, or all four providers.

## Deferred (named, not hidden)

- Subscriptions / Stripe Customer Portal (leave scope as one-time until pricing changes).
- Tax/VAT, invoicing, refunds UI (refunds happen in provider dashboards).
- Full roles/permissions (admin = single allowed email until scale demands it).
- Affiliate revenue layer — phase 2, after founding trust + distribution exist. FTC-compliant disclosure will be wired if/when added.
- Blueprint content itself — the next sprint ships the Wealth Blueprint.
