/**
 * Retry-with-backoff — server only.
 *
 * A small, dependency-free utility for wrapping outbound provider calls
 * (Stripe SDK, raw PayPal `fetch`) that can transiently fail with 429 / 5xx
 * or a network error. `rateLimit()` is the *inbound* gate (we respond 429);
 * this is the *outbound* resilience (we survive a provider's 429/5xx).
 *
 * Contract:
 *   - `fn` returns its value OR throws. When the returned value carries a
 *     numeric `.status` (as `Response` does), `withRetry` inspects it and
 *     retries on retryable statuses. Pass the raw `fetch` Response, not the
 *     result of `.json()`.
 *   - A thrown error with no `.status` (connection reset, DNS hiccup,
 *     `TypeError: fetch failed`) is treated as retryable.
 *   - A thrown error WITH a `.status` is retried only if that status is in
 *     `retryableStatuses` (lets an SDK-thrown 429 retry while a thrown 400
 *     surfaces immediately).
 *   - On final-attempt failure `withRetry` either rethrows the last error
 *     OR, if the terminal value is a `Response`, returns that `Response`
 *     so the caller's existing `if (!res.ok)` branch runs exactly once
 *     with the terminal response. No `{ ok, value }` union — callers keep
 *     their current checks.
 *
 * Never import this into a Client Component.
 */

export interface RetryOptions {
  /** Total attempts including the first. Default 3. */
  maxAttempts?: number;
  /** First backoff delay; subsequent delays double. Default 400ms. */
  baseDelayMs?: number;
  /** Cap a single delay (incl. Retry-After). Default 4000ms. */
  maxDelayMs?: number;
  /**
   * Statuses that trigger a retry. Default [408, 425, 429, 500, 502, 503, 504].
   * Non-retryable 4xx (400/401/403) surface immediately — they are real, not
   * transient, and retrying a bad-token request just burns your budget.
   */
  retryableStatuses?: number[];
}

const DEFAULTS: Required<RetryOptions> = {
  maxAttempts: 3,
  baseDelayMs: 400,
  maxDelayMs: 4000,
  retryableStatuses: [408, 425, 429, 500, 502, 503, 504],
};

function delayMs(opts: Required<RetryOptions>, attempt: number, retryAfterMs: number | null): number {
  // Exponential backoff: baseDelay * 2^(attempt-1), where `attempt` is the
  // 1-indexed retry number (1 = first retry), then capped at maxDelayMs.
  const exp = Math.min(opts.baseDelayMs * 2 ** (attempt - 1), opts.maxDelayMs);
  // Retry-After is a floor when present; otherwise fall back to exp backoff.
  const floor = retryAfterMs ?? 0;
  const capped = Math.min(Math.max(floor, exp), opts.maxDelayMs);
  // 0–50% jitter to avoid synchronized retry storms, re-capped to maxDelayMs.
  const jitter = Math.random() * 0.5 * capped;
  return Math.min(capped + jitter, opts.maxDelayMs);
}

function readRetryAfterMs(headers: Headers | undefined): number | null {
  if (!headers) return null;
  const raw = headers.get("retry-after");
  if (!raw) return null;
  // Seconds form: "120"
  const seconds = Number(raw);
  if (Number.isFinite(seconds)) return seconds * 1000;
  // HTTP-date form: "Wed, 21 Oct 2025 07:28:00 GMT"
  const date = Date.parse(raw);
  return Number.isFinite(date) ? Math.max(0, date - Date.now()) : null;
}

// Pull Retry-After off a returned value that has a Headers-like `.headers`
// (a `Response`). Non-Response results (e.g. an SDK object) have no headers —
// fall back to exponential backoff only.
function retryAfterOf(x: unknown): number | null {
  if (typeof x !== "object" || x === null) return null;
  const headers = (x as { headers?: unknown }).headers;
  // Duck-type: a Headers-like object exposes a `.get(string)` method.
  if (!headers || typeof (headers as { get?: unknown }).get !== "function") return null;
  return readRetryAfterMs(headers as Headers);
}

// Anything with a numeric .status counts as "status-coded" (Response, some
// SDK error objects). Thrown errors may also carry .status.
function statusOf(x: unknown): number | null {
  if (typeof x !== "object" || x === null) return null;
  const status = (x as { status?: unknown }).status;
  return typeof status === "number" && Number.isFinite(status) ? status : null;
}

/**
 * Run `fn` with bounded exponential backoff + jitter.
 *
 * The first attempt (`attempt === 1`) is the original call; subsequent
 * attempts wait `delayMs(...)` between them.
 */
export async function withRetry<T>(
  fn: (attempt: number) => Promise<T>,
  opts: RetryOptions = {},
): Promise<T> {
  const cfg: Required<RetryOptions> = { ...DEFAULTS, ...opts };

  for (let attempt = 1; attempt <= cfg.maxAttempts; attempt++) {
    let result: T;
    try {
      result = await fn(attempt);
    } catch (err) {
      // Thrown-with-no-status (network error) retries; thrown-with-status
      // retries only if that status is retryable; otherwise surfaces now.
      const status = statusOf(err);
      const shouldRetry = status === null || cfg.retryableStatuses.includes(status);
      if (attempt >= cfg.maxAttempts || !shouldRetry) throw err;
      await sleep(delayMs(cfg, attempt, null));
      continue;
    }

    // Returned value: `fetch` does NOT throw on 4xx/5xx. When the result
    // carries a numeric .status (as Response does), we retry on retryable
    // statuses and honor its `Retry-After`, so a 429/502 from PayPal is
    // backed off rather than handed straight to `if (!res.ok)`.
    const status = statusOf(result);
    const retryAfterMs = retryAfterOf(result);
    const retryable =
      status !== null && cfg.retryableStatuses.includes(status);

    if (!retryable || attempt >= cfg.maxAttempts) return result;

    await sleep(delayMs(cfg, attempt, retryAfterMs));
  }

  // Unreachable: the loop returns on success / a non-retryable status, and
  // throws on a failed final attempt. Kept for TS control-flow exhaustiveness.
  throw new Error("withRetry exhausted attempts without a result");
}

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
