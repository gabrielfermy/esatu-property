-- Create a table for public profiles using Supabase Auth
create table if not exists profiles (
  id uuid references auth.users on delete cascade not null primary key,
  email text,
  full_name text,
  avatar_url text,
  role text default 'buyer' check (role in ('buyer', 'seller', 'admin')),
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- Enable RLS on profiles
alter table profiles enable row level security;

create policy "Public profiles are viewable by everyone." on profiles
  for select using (true);

create policy "Users can insert their own profile." on profiles
  for insert with check (auth.uid() = id);

create policy "Users can update own profile." on profiles
  for update using (auth.uid() = id);

-- Create properties table
create table if not exists properties (
  id uuid default gen_random_uuid() primary key,
  owner_id uuid references profiles(id) on delete cascade not null,
  title text not null,
  description text,
  price numeric not null,
  currency text default 'USD',
  address text,
  city text,
  country text default 'USA',
  type text check (type in ('House', 'Apartment', 'Condo', 'Land', 'Commercial')),
  status text default 'available' check (status in ('available', 'sold', 'rented')),
  listing_type text default 'sale' check (listing_type in ('sale', 'rent')),
  bedrooms integer default 0,
  bathrooms numeric default 0,
  sqft numeric default 0,
  images text[],
  features jsonb default '{}'::jsonb,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- Enable RLS on properties
alter table properties enable row level security;

create policy "Properties are viewable by everyone." on properties
  for select using (true);

create policy "Users can create properties." on properties
  for insert with check (auth.uid() = owner_id);

create policy "Users can update own properties." on properties
  for update using (auth.uid() = owner_id);

create policy "Users can delete own properties." on properties
  for delete using (auth.uid() = owner_id);

-- Create a secure function to handle new user signup
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, email, full_name, avatar_url)
  values (new.id, new.email, new.raw_user_meta_data->>'full_name', new.raw_user_meta_data->>'avatar_url');
  return new;
end;
$$ language plpgsql security definer;

-- Trigger the function every time a user is created
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- Storage Buckets Setup (Optional but recommended)
-- You typically set this up via Dashboard, but here is SQL if using migration extensions
insert into storage.buckets (id, name, public)
values ('property-images', 'property-images', true)
on conflict (id) do nothing;

create policy "Public Access to Property Images" on storage.objects
  for select using (bucket_id = 'property-images');

create policy "Authenticated Users can upload Property Images" on storage.objects
  for insert with check (bucket_id = 'property-images' and auth.role() = 'authenticated');
