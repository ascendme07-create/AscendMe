import type { NextConfig } from "next";

/**
 * Security headers.
 *
 * CSP is permissive enough for the current stack while closing the obvious
 * holes (forbids `unsafe-eval` in production, locks scripts/connects/frames
 * to known origins). It allows inline styles (Tailwind + Framer Motion inject
 * runtime styles), the PayPal SDK, Stripe.js, and connect-back to own origin
 * + payment APIs.
 *
 * In DEVELOPMENT only, `script-src` additionally permits `'unsafe-eval'`.
 * React 19 uses eval() in dev mode to reconstruct call stacks for error
 * overlays and debug features; blocking it logs a console error and breaks
 * those dev features. React never uses eval() in production, so the strict
 * (no-unsafe-eval) policy still ships to real users untouched.
 *
 * A breach here degrades an XSS to read-only rather than cookie-stealing.
 */
const scriptSrcBase =
  "'self' 'unsafe-inline' https://www.paypal.com https://www.sandbox.paypal.com https://js.stripe.com";

// Production origin served into CSP `form-action` (e.g. https://ascendme.com).
// Read at config-eval time — CSP headers are emitted once here, not per
// request, so we can't reuse the runtime origin (`headerList.get("origin")`)
// the routes derive (app/api/checkout/stripe/route.ts). Set to your real URL
// on deploy; localhost is appended in dev regardless (see form-action below).
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();

const csp = [
  "default-src 'self'",
  `script-src ${scriptSrcBase}${process.env.NODE_ENV === "development" ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  "font-src 'self' data:",
  "img-src 'self' data: https:",
  "connect-src 'self' https://api-m.sandbox.paypal.com https://api-m.paypal.com https://api.stripe.com https://*.supabase.co wss://*.supabase.co",
  "frame-src 'self' https://www.paypal.com https://www.sandbox.paypal.com",
  "object-src 'none'",
  "base-uri 'self'",
  // form-action: covers same-origin route POSTs (POST /api/checkout/stripe),
  // the 303 redirect the Stripe route sends you to (https://checkout.stripe.com),
  // and PayPal's hosts (its Smart Buttons can navigate via form). 'self' covers
  // same-origin; checkout.stripe.com is listed because the 303 destination is
  // cross-origin and the browser blocks the whole navigation if it's not allowed.
  //
  // Production origin: set NEXT_PUBLIC_SITE_URL (e.g. https://ascendme.com) in
  // .env.local — it is appended here. In DEVELOPMENT only, the localhost origins
  // are appended automatically so `npm run dev` works with no env setup. Prod
  // ships neither localhost nor an unset-origin gap.
  `form-action 'self' https://checkout.stripe.com https://www.paypal.com https://www.sandbox.paypal.com${siteUrl ? ` ${siteUrl}` : ""}${process.env.NODE_ENV === "development" ? " http://localhost:3000 https://localhost:3000" : ""}`,
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: csp },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
  { key: "Strict-Transport-Security", value: "max-age=31536000; includeSubDomains; preload" },
];

const nextConfig: NextConfig = {
  async headers() {
    return [
      {
        source: "/:path*",
        headers: securityHeaders,
      },
    ];
  },
};

export default nextConfig;
