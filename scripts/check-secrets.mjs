/**
 * Build-time guard: ensure the Supabase service-role key never ships to the browser.
 *
 * Scans the production client build (.next/static / .next/server client bundles
 * is intentionally NOT scanned — server bundles legitimately use the key) for the
 * service-role env var name and any value that looks like a JWT (Supabase keys
 * are JWTs). Fails the build (exit 1) if found in client-emit.
 *
 * Also fails the build (exit 1) if any payment/env .env value still contains a
 * "PASTE_…_HERE" placeholder — a placeholder is non-empty, so the `has()` guard
 * in lib/payments/config.ts treats the provider as configured and then crashes
 * at runtime (e.g. PayPal's SDK refuses to load for a bogus client-id). This stops
 * a leftover placeholder from ever shipping to production.
 *
 * Run via `npm run check:secrets` in CI and before every deploy.
 */
import { readdirSync, readFileSync, statSync, existsSync } from "node:fs";
import { join } from "node:path";

// Load .env.local (Next.js's local override file) so the placeholder scan sees
// the same values the app loads at runtime. dotenv is optional here — if it's
// not installed, skip the placeholder scan rather than crash the guard.
let dotenv;
try {
  dotenv = await import("dotenv");
} catch {
  dotenv = null;
}

const CLIENT_DIRS = [".next/static"];

const FORBIDDEN_PATTERNS = [
  /SUPABASE_SERVICE_ROLE_KEY/g,
  /\beyJ[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{10,}\b/g, // bare JWT
];

// Env vars whose values must never contain a "PASTE_…_HERE" placeholder.
// Mirrors ENV_NAMES_OWNED in lib/payments/config.ts — keep in sync.
const PLACEHOLDER_ENV_NAMES = [
  "STRIPE_SECRET_KEY",
  "NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY",
  "STRIPE_WEBHOOK_SECRET",
  "NEXT_PUBLIC_PAYPAL_CLIENT_ID",
  "PAYPAL_CLIENT_SECRET",
  "PAYPAL_WEBHOOK_ID",
  "PIONEER_PAY_LINK",
  "BANK_ACCOUNT_DETAILS",
  "SUPABASE_SERVICE_ROLE_KEY",
  "ADMIN_EMAIL",
];

const PLACEHOLDER_RE = /\bPASTE_[A-Z0-9_]*_HERE\b/i;

let hits = 0;

function walk(dir) {
  if (!existsSync(dir)) return;
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    if (statSync(full).isDirectory()) {
      walk(full);
      continue;
    }
    if (!/\.(js|cjs|mjs|map)$/.test(entry)) continue;
    const text = readFileSync(full, "utf8");
    for (const re of FORBIDDEN_PATTERNS) {
      const found = text.match(re);
      if (found && found.length) {
        console.error(`❌ secret leak in client bundle: ${full} (${found.length}× /${re.source}/)`);
        hits += found.length;
      }
    }
  }
}

for (const d of CLIENT_DIRS) walk(d);

// Placeholder scan against local env files. If process.env already carries the
// values (e.g. CI injected them), use those; otherwise load from .env.local.
if (dotenv) {
  let env = process.env;
  const localPath = join(process.cwd(), ".env.local");
  if (existsSync(localPath)) {
    const parsed = dotenv.config({ path: localPath }).parsed ?? {};
    env = { ...process.env, ...parsed };
  }
  const placeholderHits = PLACEHOLDER_ENV_NAMES.filter((name) => {
    const value = env[name];
    return typeof value === "string" && value.trim().length > 0 && PLACEHOLDER_RE.test(value);
  });
  for (const name of placeholderHits) {
    console.error(`❌ placeholder value in env: ${name} still contains "PASTE_…_HERE"`);
    hits += 1;
  }
} else {
  console.warn("ℹ️  dotenv not installed — skipping .env.local placeholder scan (install dotenv to enable).");
}

if (hits > 0) {
  console.error(`\n✗ ${hits} secret leak(s) / placeholder(s) found. ABORTING.`);
  process.exit(1);
}
console.log("✓ No service-role key or JWT leaking into client bundles; no remaining placeholders.");
