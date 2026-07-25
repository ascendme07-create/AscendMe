import { ReactNode } from "react";
import Container from "@/components/ui/primitives/Container";

export default function DashboardLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <div className="min-h-screen bg-[#08111f] text-white">
      <header className="border-b border-white/10 py-6">
        <Container>
          <div className="flex items-center justify-between">
            <h1 className="text-xl font-bold">AscendMe Dashboard</h1>
            <span className="rounded-full bg-[#D4AF37]/10 px-3 py-1 text-xs font-semibold text-[#D4AF37]">
              Edition 1
            </span>
          </div>
        </Container>
      </header>
      <main className="py-12">
        <Container>{children}</Container>
      </main>
    </div>
  );
}