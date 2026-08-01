-- Run this in the Supabase SQL Editor after schema.sql

create table if not exists contact_messages (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null,
  email text not null,
  message text not null
);

alter table contact_messages enable row level security;

create policy "Anyone can submit a contact message"
  on contact_messages for insert
  to anon, authenticated
  with check (true);

create policy "Authenticated users can read contact messages"
  on contact_messages for select
  to authenticated
  using (true);

create policy "Authenticated users can delete contact messages"
  on contact_messages for delete
  to authenticated
  using (true);
