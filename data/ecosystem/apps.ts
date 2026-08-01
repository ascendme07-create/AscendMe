/**
 * AscendMe ecosystem — the satellite apps that live on this platform.
 *
 * AscendMe is the host: the membership, the billing, and the brand hub.
 * Each satellite app (EltrackMe is the first) is a product in the empire.
 *
 * Today the integration shape is a deep link + honest "an AscendMe product"
 * framing. The registry is the seam: real integration later (shared Supabase
 * auth, cross-sell at checkout, embedded surface) becomes a field on the
 * entry, not a rebuild of this section.
 *
 * Add a new app: one object here. Don't invent a launch for an app that
 * hasn't shipped — use status "coming-soon" and be honest about it.
 */

export type EcosystemAppStatus = "live" | "coming-soon";

export interface EcosystemApp {
  id: string;
  name: string;
  tagline: string;
  description: string;
  /** Where "learn more" / "open" goes. Use the app's real URL when it exists. */
  href: string;
  status: EcosystemAppStatus;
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
    // Replace with EltrackMe's real URL when live. Honest placeholder until then.
    href: "https://eltrackme.com",
    status: "coming-soon",
    gradient: "from-[#5B8DEF] to-[#7CC7FF]",
  },
];

export function getEcosystemApp(id: string): EcosystemApp | null {
  return ecosystemApps.find((app) => app.id === id) ?? null;
}
