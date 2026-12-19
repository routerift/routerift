-- RouteRift database setup
-- Supabase dashboard -> SQL Editor -> New query -> paste all of this -> Run

-- 1. Profiles: one row per user, created automatically at signup
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  email text,
  created_at timestamptz not null default now()
);

alter table public.profiles enable row level security;

create policy "Users can read own profile"
  on public.profiles for select
  using (auth.uid() = id);

create policy "Users can update own profile"
  on public.profiles for update
  using (auth.uid() = id);

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, full_name, email)
  values (
    new.id,
    coalesce(new.raw_user_meta_data->>'full_name', new.raw_user_meta_data->>'name'),
    new.email
  );
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- 2. Purchases: what each user has bought
-- Users can only READ their own rows. Rows are written only by the server
-- (service role) after Razorpay payment is verified, so nobody can fake a purchase.
create table if not exists public.purchases (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  product_id text not null check (product_id in ('roadmap', 'mcq', 'labs', 'bundle')),
  amount_inr integer not null,
  razorpay_order_id text,
  razorpay_payment_id text unique,
  created_at timestamptz not null default now()
);

alter table public.purchases enable row level security;

create policy "Users can read own purchases"
  on public.purchases for select
  using (auth.uid() = user_id);

create index if not exists purchases_user_idx on public.purchases(user_id);
