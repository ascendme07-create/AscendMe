"use server";

import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { adminEmail } from "@/lib/payments/config";
import { reconcileOrder, type OrderStatus } from "@/lib/orders";

/** Returns true if the current user is the configured admin. */
export async function isAdmin(): Promise<boolean> {
  const allowed = adminEmail();
  if (!allowed) return false;

  try {
    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();
    return Boolean(user?.email && user.email.toLowerCase() === allowed.toLowerCase());
  } catch {
    return false;
  }
}

/** Force admin-only access for a page/route. Redirects to login if not admin. */
export async function requireAdmin() {
  if (await isAdmin()) return;
  redirect("/auth/login");
}

export async function reconcile(orderId: string, status: OrderStatus, formData?: FormData) {
  void formData;
  if (!(await isAdmin())) {
    throw new Error("Not authorized.");
  }
  await reconcileOrder(orderId, status);
}
