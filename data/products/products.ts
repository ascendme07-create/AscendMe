export type ProductType =
  | "membership"
  | "blueprint"
  | "course"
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
];
