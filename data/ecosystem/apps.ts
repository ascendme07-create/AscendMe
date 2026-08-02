/**
 * AscendMe ecosystem — satellite apps on the AscendMe platform.
 *
 * AscendMe is the host: Supabase auth (shared identity), the `orders` table
 * (shared billing), and the brand hub. Each satellite app is an elite-tier
 * product ON the platform, reached through a defined access protocol — not a
 * loose outbound link.
 *
 * Add a new app: one object here. Never invent an "available" app that hasn't
 * shipped — use status "coming-soon" and be honest about it.
 *
 * Real integration is encoded as fields, not promises:
 *   - access        : how the member reaches the app today
 *   - entitlement   : which purchase (product id) opens it; null = none yet
 *   - domain        : the app's canonical origin (for future cookie-domain + SSO)
 *   - embeddable    : true once the app ships an embeddable surface /iframe route
 *
 * See docs/ECOSYSTEM.md for the full integration architecture.
 */

export type EcosystemAppStatus = "live" | "coming-soon";

/** How an app is reached from within AscendMe today. */
export type AppAccess =
  /** Outbound link to the app's own domain. Today's shape for EltrackMe. */
  | "hosted-link"
  /** Future: an <iframe> surface mounted under /apps/[id]. */
  | "embedded"
  /** Future: cross-domain SSO into the app (shared Supabase session). */
  | "sso";

export interface EcosystemApp {
  id: string;
  name: string;
  tagline: string;
  description: string;
  status: EcosystemAppStatus;
  access: AppAccess;
  /** Product id a paid order for which grants access to this app, or null. */
  entitlement: string | null;
  /** Canonical origin. Used for cookie-domain / SSO wiring when access crosses that bar. */
  domain: string | null;
  /** Where the member goes today. For "hosted-link" this is the app's URL. */
  href: string;
  /** Tailwind gradient classes, mirroring the pillar-gradient visual language. */
  gradient: string;
}

export const ecosystemApps: EcosystemApp[] = [
  {
    id: "eltrackme",
    name: "EltrackMe",
    tagline: "Track the metrics that compound — every elite habit, in one place.",
    description:
      "The first app in the AscendMe ecosystem. A focused tracking surface for the habits and numbers your Blueprints ask you to run — so the 90-day systems don't live in your head, they live on a dashboard. Built for the member who wants the system to watch itself.",
    status: "coming-soon",
    access: "hosted-link",
    // The founding membership (id "membership") will open EltrackMe — it is an
    // elite-tier perk of the platform, not a separate purchase. Until it ships,
    // this is the contract: a member with a paid "membership" row is entitled.
    entitlement: "membership",
    domain: "https://eltrackme.com",
    // Replace with EltrackMe's real URL when live. Honest placeholder until then.
    href: "https://eltrackme.com",
    gradient: "from-[#5B8DEF] to-[#7CC7FF]",
  },
];

export function getEcosystemApp(id: string): EcosystemApp | null {
  return ecosystemApps.find((app) => app.id === id) ?? null;
}

/**
 * Resolve the satellite apps a member is entitled to, given their paid product
 * ids. Reuses lib/orders logic by contract: pass the product_ids from paid
 * orders (getOrdersForUser), and this maps them to apps. Kept here next to the
 * registry so the entitlement mapping lives with the app definitions.
 *
 * A "membership" row opens every app whose entitlement is "membership".
 * An explicit app.product entitlement opens that one app. Extend as apps add
 * their own entitlement products.
 */
export function entitledApps(paidProductIds: string[]): EcosystemApp[] {
  const owned = new Set(paidProductIds);
  return ecosystemApps.filter((app) => app.entitlement !== null && owned.has(app.entitlement));
}
