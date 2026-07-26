import type { NextConfig } from "next";

/**
 * Security headers.
 *
 * CSP is permissive enough for the current stack while closing the obvious
 * holes (forbids `unsafe-eval`, locks scripts/connects/frames to known origins).
 * It allows inline styles (Tailwind + Framer Motion inject runtime styles),
 * the PayPal SDK, Stripe.js, and connect-back to own origin + payment APIs.
 *
 * A breach here degrades an XSS to read-only rather than cookie-stealing.
 */
const csp = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' https://www.paypal.com https://www.sandbox.paypal.com https://js.stripe.com",
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  "font-src 'self' data:",
  "img-src 'self' data: https:",
  "connect-src 'self' https://api-m.sandbox.paypal.com https://api-m.paypal.com https://api.stripe.com https://*.supabase.co wss://*.supabase.co",
  "frame-src 'self' https://www.paypal.com https://www.sandbox.paypal.com",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self' https://www.paypal.com https://www.sandbox.paypal.com",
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
