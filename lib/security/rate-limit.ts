/**
 * Minimal in-memory IP rate limiter — server only.
 *
 * Good enough for pre-launch founding traffic: a single-process, per-IP window.
 * Replace with an Upstash/Redis limiter before you run behind multiple
 * instances or persist meaningful traffic (this counter resets on each
 * cold start, and an instance restart wipes history).
 *
 * Usage within a route handler:
 *   const limited = rateLimit(request, { windowMs: 60_000, max: 10 });
 *   if (limited) return NextResponse.json({ error: "Too many requests" }, { status: 429 });
 */

interface Bucket {
  count: number;
  resetAt: number;
}

const buckets = new Map<string, Bucket>();
// Opportunistic sweep so the map doesn't grow unbounded.
const SWEEP_EVERY = 1000;
let sinceSweep = 0;

function clientIp(request: Request): string {
  // Behind a proxy/load balancer set X-Forwarded-For at the edge; trust the
  // first hop only. For local dev this falls back to the connection.
  const xff = request.headers.get("x-forwarded-for");
  if (xff) return xff.split(",")[0]!.trim();
  return request.headers.get("x-real-ip") ?? "local";
}

export function rateLimit(
  request: Request,
  opts: { windowMs: number; max: number },
): boolean {
  const key = clientIp(request);
  const now = Date.now();

  if ((sinceSweep += 1) >= SWEEP_EVERY) {
    sinceSweep = 0;
    for (const [k, b] of buckets) {
      if (b.resetAt <= now) buckets.delete(k);
    }
  }

  const existing = buckets.get(key);
  if (!existing || existing.resetAt <= now) {
    buckets.set(key, { count: 1, resetAt: now + opts.windowMs });
    return false;
  }

  existing.count += 1;
  return existing.count > opts.max;
}
