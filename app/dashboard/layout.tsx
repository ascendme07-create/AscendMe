import type { ReactNode } from "react";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

export default async function DashboardLayout({
  children,
}: {
  children: ReactNode;
}) {
  let hasUser = false;

  try {
    const supabase = await createClient();
    const { data } = await supabase.auth.getUser();
    hasUser = !!data.user;
  } catch {
    hasUser = false;
  }

  if (!hasUser) {
    redirect("/auth/login");
  }

  return <>{children}</>;
}
