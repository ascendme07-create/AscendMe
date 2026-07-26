"use server";

import { redirect } from "next/navigation";
import { headers } from "next/headers";
import { createClient } from "@/lib/supabase/server";

export interface AuthState {
  error?: string;
  message?: string;
}

async function getClient() {
  try {
    return await createClient();
  } catch {
    return null;
  }
}

export async function signIn(prev: AuthState, formData: FormData): Promise<AuthState> {
  void prev;
  const email = String(formData.get("email") ?? "");
  const password = String(formData.get("password") ?? "");

  if (!email || !password) {
    return { error: "Enter your email and password." };
  }

  const supabase = await getClient();
  if (!supabase) {
    return { error: "Authentication is not configured yet. Add your Supabase environment variables." };
  }

  const { error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) {
    return { error: error.message };
  }

  redirect("/dashboard");
}

export async function signUp(prev: AuthState, formData: FormData): Promise<AuthState> {
  void prev;
  const email = String(formData.get("email") ?? "");
  const password = String(formData.get("password") ?? "");
  const name = String(formData.get("name") ?? "").trim();

  if (!email || !password) {
    return { error: "Enter your email and password." };
  }
  if (password.length < 6) {
    return { error: "Password must be at least 6 characters." };
  }

  const supabase = await getClient();
  if (!supabase) {
    return { error: "Authentication is not configured yet. Add your Supabase environment variables." };
  }

  const headerList = await headers();
  const origin = headerList.get("origin") ?? "http://localhost:3000";

  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      emailRedirectTo: `${origin}/auth/callback`,
      data: name ? { name } : undefined,
    },
  });

  if (error) {
    return { error: error.message };
  }
  if (data.user && !data.session) {
    return { message: "Account created. Check your email to confirm your address." };
  }

  redirect("/dashboard");
}

export async function signOut() {
  const supabase = await getClient();
  if (supabase) {
    await supabase.auth.signOut();
  }
  redirect("/auth/login");
}
