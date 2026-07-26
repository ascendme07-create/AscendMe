/**
 * Minimal Supabase Database types.
 *
 * As the project grows, replace this with types generated from your real
 * schema (`supabase gen types typescript`). For now it declares only the
 * `orders` table so the admin client's query builder is correctly typed
 * instead of falling back to `never`.
 */

export interface Database {
  public: {
    Tables: {
      orders: {
        Row: {
          id: string;
          user_id: string | null;
          email: string | null;
          product_id: string;
          product_title: string;
          amount_cents: number;
          currency: string;
          provider: string;
          status: string;
          external_session_id: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id?: string | null;
          email?: string | null;
          product_id: string;
          product_title: string;
          amount_cents: number;
          currency: string;
          provider: string;
          status?: string;
          external_session_id?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string | null;
          email?: string | null;
          product_id?: string;
          product_title?: string;
          amount_cents?: number;
          currency?: string;
          provider?: string;
          status?: string;
          external_session_id?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
}

export type Tables = Database["public"]["Tables"];
