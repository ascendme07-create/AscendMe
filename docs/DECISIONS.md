# Decisions (ADRs in spirit)

One decision per heading. Capture the issue, the choice, and the *why* before the rationale is forgotten.


## Testimonials / Social Proof

**Decision:** Replaced with a Founding Members section.

**Why:** The platform is pre-launch with no real users yet; fabricating testimonials would violate integrity and erode long-term brand trust. Swap in real testimonials once genuine users exist — the same content-layer architecture applies.


## Build performance

**Issue:** Build times fluctuate between 2–8.5 min despite moving off Downloads / OneDrive.

**Working hypothesis:** Windows Defender real-time scanning and/or Turbopack cache interaction.

**Decision:** Defer investigation until after the landing page ships. Candidate fixes to evaluate later: exclude the project folder from real-time AV scanning; switch dev from Turbopack to webpack.


## Payments resilience (this push)

**Decision:** Add an outbound retry layer (`lib/security/retry.ts`), Stripe `Idempotency-Key`, and PayPal webhook redelivery (return `500` on `markOrderPaid` failure).

**Why:** A single provider 429 / 502 / network blip could otherwise leave an order `pending` forever (dropped webhook) or duplicate a checkout session. Redelivery is safe because `markOrderPaid` filters on `status = 'pending'`, so a replay after success no-ops. See `docs/ARCHITECTURE.md` → *Resilience*.
