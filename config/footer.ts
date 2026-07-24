export interface FooterLink {
  label: string;
  href: string;
}

export interface FooterColumnData {
  title: string;
  links: FooterLink[];
}

export const footerColumns: FooterColumnData[] = [
  {
    title: "Platform",
    links: [
      { label: "Ascend Membership", href: "#pricing" },
      { label: "Wealth Blueprint", href: "#pricing" },
      { label: "Health Blueprint", href: "#pricing" },
      { label: "Relationships Blueprint", href: "#pricing" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "Roadmap", href: "#" },
      { label: "Founding Members", href: "#founding" },
      { label: "Contact", href: "#" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "FAQ", href: "#faq" },
      { label: "Privacy Policy", href: "#" },
      { label: "Terms of Service", href: "#" },
    ],
  },
];

export const socialLinks = [
  { label: "Twitter", href: "#", icon: "Twitter" },
  { label: "Instagram", href: "#", icon: "Instagram" },
  { label: "YouTube", href: "#", icon: "Youtube" },
  { label: "LinkedIn", href: "#", icon: "Linkedin" },
];
