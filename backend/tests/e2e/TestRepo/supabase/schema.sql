-- ============================================================
-- Portfolio 3D — Supabase Schema
-- ============================================================

-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- ============================================================
-- Contacts table
-- ============================================================
create table if not exists public.contacts (
  id          uuid primary key default uuid_generate_v4(),
  name        text not null check (char_length(name) <= 100),
  email       text not null check (char_length(email) <= 200),
  message     text not null check (char_length(message) <= 2000),
  created_at  timestamptz not null default now()
);

-- RLS
alter table public.contacts enable row level security;

-- Only allow inserts from anon (contact form submissions)
create policy "Allow anon insert" on public.contacts
  for insert to anon with check (true);

-- Only allow authenticated users to read
create policy "Allow auth read" on public.contacts
  for select to authenticated using (true);

-- ============================================================
-- Analytics table
-- ============================================================
create table if not exists public.analytics (
  id          uuid primary key default uuid_generate_v4(),
  event       text not null check (char_length(event) <= 100),
  metadata    jsonb not null default '{}',
  created_at  timestamptz not null default now()
);

-- RLS
alter table public.analytics enable row level security;

-- Allow anon inserts (page views, clicks)
create policy "Allow anon insert" on public.analytics
  for insert to anon with check (true);

-- Only allow authenticated users to read analytics
create policy "Allow auth read" on public.analytics
  for select to authenticated using (true);

-- ============================================================
-- Indexes
-- ============================================================
create index if not exists contacts_created_at_idx on public.contacts (created_at desc);
create index if not exists analytics_event_idx on public.analytics (event);
create index if not exists analytics_created_at_idx on public.analytics (created_at desc);
