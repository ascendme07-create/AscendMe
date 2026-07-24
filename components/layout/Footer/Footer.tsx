import Link from "next/link";
import Container from "@/components/ui/primitives/Container";
import Logo from "@/components/ui/logo";

const pillarLinks = [
  { label: "Wealth Blueprint", href: "#pricing" },
  { label: "Health Blueprint", href: "#pricing" },
  { label: "Relationships Blueprint", href: "#pricing" },
];

const companyLinks = [
  { label: "Founding Members", href: "#founding" },
  { label: "Roadmap", href: "#" },
  { label: "FAQ", href: "#faq" },
];

const resourceLinks = [
  { label: "Privacy Policy", href: "#" },
  { label: "Terms of Service", href: "#" },
];

export default function Footer() {
  return (
    <footer className="relative border-t border-white/10 bg-[#060a14]">
      <Container>
        <div className="py-16">
          <div className="grid gap-12 md:grid-cols-4">
            
            <div className="md:col-span-1">
              <Logo size={32} showText />
              <p className="mt-4 text-sm leading-6 text-slate-500">
                One focused platform for wealth, health, and relationships.
              </p>
            </div>

            <div>
              <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-slate-300">
                Platform
              </h4>
              <ul className="mt-5 space-y-3">
                {pillarLinks.map((link) => (
                  <li key={link.label}>
                    <Link href={link.href} className="text-sm text-slate-500 hover:text-white transition">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-slate-300">
                Company
              </h4>
              <ul className="mt-5 space-y-3">
                {companyLinks.map((link) => (
                  <li key={link.label}>
                    <Link href={link.href} className="text-sm text-slate-500 hover:text-white transition">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-slate-300">
                Resources
              </h4>
              <ul className="mt-5 space-y-3">
                {resourceLinks.map((link) => (
                  <li key={link.label}>
                    <Link href={link.href} className="text-sm text-slate-500 hover:text-white transition">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

          </div>

          <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 md:flex-row">
            <p className="text-xs text-slate-600">
              © {new Date().getFullYear()} AscendMe. All rights reserved.
            </p>
            <p className="text-xs uppercase tracking-[0.35em] text-slate-700">
              Rise Every Day
            </p>
          </div>

        </div>
      </Container>
    </footer>
  );
}