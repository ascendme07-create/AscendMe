-- AscendMe — orders table for payment reconciliation.
-- Run once in the Supabase SQL editor (or via psql). Safe to re-run.
-- Stores one-time payment orders across Stripe, PayPal, Pioneer, and Bank Transfer.

create extension if not exists pgcrypto;

create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete set null,
  email text,                               -- for guest / manual orders
  product_id text not null,                 -- matches data/products/products.ts ids
  product_title text not null,
  amount_cents integer not null,
  currency text not null default 'USD',
  provider text not null,                   -- 'stripe' | 'paypal' | 'pioneer' | 'bank'
  status text not null default 'pending',   -- pending | paid | failed | refunded
  external_session_id text,                 -- Stripe session_id / PayPal order id / bank reference
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Updated_at trigger so reconciliations bump the column.
create or replace function public.set_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists orders_set_updated_at on public.orders;
create trigger orders_set_updated_at
  before update on public.orders
  for each row execute function public.set_updated_at();

-- Row Level Security: a user can read/insert only their own orders.
-- Service role (used by webhooks + admin) bypasses RLS entirely.
alter table public.orders enable row level security;

drop policy if exists "Users can read own orders" on public.orders;
create policy "Users can read own orders"
  on public.orders for select
  using (auth.uid() = user_id);

drop policy if exists "Users can insert own orders" on public.orders;
create policy "Users can insert own orders"
  on public.orders for insert
  with check (auth.uid() = user_id);

-- Users may NOT update status themselves — only the service role (webhooks/admin) can.
-- The UPDATE policy below allows a user to edit other columns on their own row but
-- pins status: NEW.status must equal OLD.status, so no one can self-mark "paid".
-- Service-role writes (webhooks, /admin) bypass RLS entirely and are unaffected.
drop policy if exists "Users can update own orders except status" on public.orders;
create policy "Users can update own orders except status"
  on public.orders for update
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id AND NEW.status = OLD.status);
