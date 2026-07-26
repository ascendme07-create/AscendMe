import { createClient } from "@supabase/supabase-js";
import type { Database } from "@/types/database";

/**
 * Service-role Supabase client. SERVER ONLY.
 * Bypasses Row Level Security — used exclusively by webhooks and /admin
 * to write order status. Never import this into a Client Component and
 * never expose the service role key to the browser (do NOT prefix the
 * env var with NEXT_PUBLIC_).
 *
 * Uses the JS client (not @supabase/ssr's cookies client) because webhooks
 * and admin pages do not proxy an end user's cookie session.
 */

let cached: ReturnType<typeof createClient<Database>> | null = null;

export function createAdminClient() {
  if (cached) return cached;

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!url || !serviceRoleKey) {
    throw new Error(
      "Missing Supabase service-role configuration. Set NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY in .env.local for webhook/admin order writes.",
    );
  }

  cached = createClient<Database>(url, serviceRoleKey, {
    auth: { autoRefreshToken: false, persistSession: false },
  });
  return cached;
}
