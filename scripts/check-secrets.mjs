/**
 * Build-time guard: ensure the Supabase service-role key never ships to the browser.
 *
 * Scans the production client build (.next/static / .next/server client bundles
 * is intentionally NOT scanned — server bundles legitimately use the key) for the
 * service-role env var name and any value that looks like a JWT (Supabase keys
 * are JWTs). Fails the build (exit 1) if found in client-emit.
 *
 * Run via `npm run check:secrets` in CI and before every deploy.
 */
import { readdirSync, readFileSync, statSync, existsSync } from "node:fs";
import { join } from "node:path";

const CLIENT_DIRS = [".next/static"];

const FORBIDDEN_PATTERNS = [
  /SUPABASE_SERVICE_ROLE_KEY/g,
  /\beyJ[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{10,}\b/g, // bare JWT
];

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

if (hits > 0) {
  console.error(`\n✗ ${hits} potential secret leak(s) found in the client build. ABORTING.`);
  process.exit(1);
}
console.log("✓ No service-role key or JWT leaking into client bundles.");
