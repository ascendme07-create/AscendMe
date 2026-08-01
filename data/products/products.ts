export type ProductType =
  | "membership"
  | "blueprint"
  | "course"
  | "ebook"
  | "template";

export type ProductCategory =
  | "wealth"
  | "health"
  | "relationships"
  | "platform";

export interface Product {
  id: string;
  slug: string;
  title: string;
  description: string;
  type: ProductType;
  category: ProductCategory;
  price: number;
  currency: "USD";
  featured: boolean;
  highlights: string[];
}

export const products: Product[] = [
  {
    id: "membership",
    slug: "ascend-membership",
    title: "Ascend Membership",
    description:
      "Founding access to the AscendMe ecosystem and every Edition 1 Blueprint — Wealth, Health, and Relationships. Each is a 90-day system you run, not a course you watch. You shape what Edition 2 becomes.",
    type: "membership",
    category: "platform",
    price: 97,
    currency: "USD",
    featured: true,
    highlights: [
      "Wealth Blueprint — 90-day money system",
      "Health Blueprint — 90-day wellbeing system",
      "Relationships Blueprint — 90-day connection system",
      "Founding Rollover to Every Edition",
      "Lifetime Founding Price",
      "Shape the Roadmap as a Co-Builder",
    ],
  },
  {
    id: "wealth-blueprint",
    slug: "wealth-blueprint",
    title: "Wealth Blueprint",
    description:
      "Practical systems for budgeting, saving, investing, and income growth.",
    type: "blueprint",
    category: "wealth",
    price: 19,
    currency: "USD",
    featured: false,
    highlights: [
      "Budgeting System",
      "Saving Strategy",
      "Investment Basics",
      "Income Growth",
    ],
  },
  {
    id: "health-blueprint",
    slug: "health-blueprint",
    title: "Health Blueprint",
    description:
      "Build sustainable routines for movement, nutrition, sleep, and wellbeing.",
    type: "blueprint",
    category: "health",
    price: 19,
    currency: "USD",
    featured: false,
    highlights: [
      "Nutrition Habits",
      "Fitness Routine",
      "Sleep System",
      "Mental Wellness",
    ],
  },
  {
    id: "relationships-blueprint",
    slug: "relationships-blueprint",
    title: "Relationships Blueprint",
    description:
      "Build stronger communication, trust, and meaningful human connections.",
    type: "blueprint",
    category: "relationships",
    price: 19,
    currency: "USD",
    featured: false,
    highlights: [
      "Communication Skills",
      "Trust Building",
      "Emotional Intelligence",
      "Healthy Connections",
    ],
  },
  // ── Shop: standalone digital products (e-books, courses). ─────────────
  // These are sellable on their own — not Blueprints, not the membership.
  // Swap the placeholder copy/price for real products as they're authored.
  {
    id: "wealth-field-guide-ebook",
    slug: "wealth-field-guide",
    title: "The Wealth Field Guide",
    description:
      "A pocket e-book companion to the Wealth Blueprint — the budget buckets, the audit prompts, and the one-page monthly card you actually use.",
    type: "ebook",
    category: "wealth",
    price: 9,
    currency: "USD",
    featured: false,
    highlights: [
      "90-day budget bucket framework",
      "One-page monthly money card",
      "Audit prompt checklist",
    ],
  },
  {
    id: "deep-relationships-course",
    slug: "deep-relationships",
    title: "Deep Relationships (Course)",
    description:
      "A self-paced course extending the Relationships Blueprint — guided scripts for hard conversations, trust-repair drills, and a 4-week connection sprint.",
    type: "course",
    category: "relationships",
    price: 39,
    currency: "USD",
    featured: false,
    highlights: [
      "Scripts for hard conversations",
      "Trust-repair drills",
      "4-week connection sprint",
    ],
  },
];
