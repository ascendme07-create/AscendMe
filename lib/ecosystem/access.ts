/**
 * Ecosystem access — who can reach a satellite app.
 *
 * Server only. Mirrors the blueprint gate in app/blueprints/[pillarId]/page.tsx:
 * a paid order row is the source of truth. Here it's the app's `entitlement`
 * product id (see data/ecosystem/apps.ts) — today, "membership" opens EltrackMe.
 */
import { getOrdersForUser } from "@/lib/orders";
import { ecosystemApps, entitledApps } from "@/data/ecosystem/apps";

/**
 * The satellite apps the signed-in user is entitled to, from their paid order
 * rows. Returns [] when orders aren't configured or the user owns nothing.
 *
 * Only "live" apps are returned: a coming-soon app stays a teaser even for an
 * entitled member — they're entitled to it, it just hasn't shipped yet, so the
 * card (not this function) governs that honest state.
 */
export async function entitledEcosystemApps(userId: string) {
  const orders = await getOrdersForUser(userId);
  const paidProductIds = orders.map((o) => o.product_id);
  return entitledApps(paidProductIds).filter((app) => {
    const live = ecosystemApps.find((a) => a.id === app.id);
    return live?.status === "live";
  });
}

/**
 * Does this signed-in user get THIS app? Used when a route needs a hard
 * yes/no for one app (e.g. a future /apps/[id] embedded route).
 */
export async function canAccessApp(userId: string, appId: string): Promise<boolean> {
  const app = ecosystemApps.find((a) => a.id === appId);
  if (!app || app.status !== "live" || !app.entitlement) return false;
  const orders = await getOrdersForUser(userId);
  return orders.some((o) => o.product_id === app.entitlement);
}
