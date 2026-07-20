-- Run this in Supabase: SQL Editor → New query → Run
create table if not exists public.part_requests (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  name text not null,
  phone text not null,
  email text,
  vehicle_brand text,
  part_needed text not null,
  message text
);

alter table public.part_requests enable row level security;

-- The site writes through its protected Vercel server function using the service-role key.
-- No public table access is allowed.
