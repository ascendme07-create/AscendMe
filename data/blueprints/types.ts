/**
 * Blueprint content — the actual product a founding member consumes.
 *
 * This is the gated truth behind the paywall. Each Blueprint is a structured
 * curriculum built from Modules, each Module contains Lessons, and each Lesson
 * has authored content (here as structured prose/sections).
 *
 * Integrity rule (from docs/DECISIONS.md, no fabricated social proof):
 *  - A pillar is `status: "available"` only when its content is genuinely authored.
 *  - Outlined-only pillars are `status: "shipping-in-edition-1"` — honest about
 *    the founding co-build framing. Never `available` with fake/placeholder lessons.
 *
 * Taxonomy reuses the marketing pillar ids (wealth / health / relationships) so a
 * member sees the same pillars on the landing page and inside the product.
 */

export type PillarId = "wealth" | "health" | "relationships";
export type BlueprintStatus = "available" | "shipping-in-edition-1";

export interface LessonSection {
  heading: string;
  body: string;
}

export interface Lesson {
  id: string;
  title: string;
  summary: string;
  sections: LessonSection[];
  exercise?: string;
}

export interface Module {
  id: string;
  title: string;
  outcome: string; // what the member can DO after this module
  lessons: Lesson[];
}

export interface Blueprint {
  id: PillarId;
  title: string;
  status: BlueprintStatus;
  tagline: string;
  promise: string; // the 90-day outcome
  modules: Module[];
}
