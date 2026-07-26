import { createClient } from "@/lib/supabase/server";

/** Resolve the logged-in user (if any) from a route handler's cookie session. */
export async function getRequestUser() {
  try {
    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();
    return user;
  } catch {
    return null;
  }
}
