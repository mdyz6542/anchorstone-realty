-- Run this in the Supabase SQL Editor (Dashboard > SQL Editor > New query)

create table if not exists listings (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  title text not null,
  description text not null default '',
  price numeric not null,
  address text not null,
  city text not null,
  state text not null,
  bedrooms int not null default 0,
  bathrooms numeric not null default 0,
  square_feet int not null default 0,
  image_url text,
  status text not null default 'available' check (status in ('available', 'pending', 'sold'))
);

alter table listings enable row level security;

create policy "Public can read listings"
  on listings for select
  using (true);

create policy "Authenticated users can insert listings"
  on listings for insert
  to authenticated
  with check (true);

create policy "Authenticated users can update listings"
  on listings for update
  to authenticated
  using (true);

create policy "Authenticated users can delete listings"
  on listings for delete
  to authenticated
  using (true);
