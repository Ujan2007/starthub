create extension if not exists pgcrypto;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text,
  created_at timestamp with time zone default timezone('utc'::text, now())
);

alter table public.profiles enable row level security;

alter table public.profiles
  add column if not exists member_id bigint;

create sequence if not exists public.profiles_member_id_seq;

alter table public.profiles
  alter column member_id set default nextval('public.profiles_member_id_seq');

update public.profiles
set member_id = nextval('public.profiles_member_id_seq')
where member_id is null;

select setval('public.profiles_member_id_seq', coalesce((select max(member_id) from public.profiles), 0) + 1, false);

create unique index if not exists profiles_member_id_key on public.profiles(member_id);

drop policy if exists "Users can read own profile" on public.profiles;
drop policy if exists "Users can insert own profile" on public.profiles;
drop policy if exists "Users can update own profile" on public.profiles;

create policy "Users can read own profile" on public.profiles
  for select to authenticated
  using (auth.uid() = id);

create policy "Users can insert own profile" on public.profiles
  for insert to authenticated
  with check (auth.uid() = id);

create policy "Users can update own profile" on public.profiles
  for update to authenticated
  using (auth.uid() = id)
  with check (auth.uid() = id);

create table if not exists public.ideas (
  id uuid default gen_random_uuid() primary key,
  title text not null,
  problem text not null,
  solution text not null,
  target_audience text not null,
  current_stage text not null,
  review_mode text not null,
  tagline text,
  founder_questions text[] default '{}',
  created_at timestamp with time zone default timezone('utc'::text, now())
);

alter table public.ideas
  add column if not exists user_id uuid references auth.users(id) on delete set null;

alter table public.ideas
  add column if not exists member_id bigint;

alter table public.ideas enable row level security;

drop policy if exists "Allow public inserts" on public.ideas;
drop policy if exists "Allow public reads" on public.ideas;
drop policy if exists "Authenticated users can insert ideas" on public.ideas;
drop policy if exists "Authenticated users can update own ideas" on public.ideas;

create policy "Allow public reads" on public.ideas
  for select to public
  using (true);

create policy "Authenticated users can insert ideas" on public.ideas
  for insert to authenticated
  with check (auth.uid() = user_id or user_id is null);

create policy "Authenticated users can update own ideas" on public.ideas
  for update to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

create table if not exists public.reviews (
  id uuid default gen_random_uuid() primary key,
  idea_id uuid references public.ideas(id) on delete cascade,
  answers jsonb not null default '{}'::jsonb,
  created_at timestamp with time zone default timezone('utc'::text, now())
);

alter table public.reviews
  add column if not exists user_id uuid references auth.users(id) on delete set null;

alter table public.reviews
  add column if not exists member_id bigint;

alter table public.reviews enable row level security;

drop policy if exists "Allow public reads" on public.reviews;
drop policy if exists "Authenticated users can insert reviews" on public.reviews;
drop policy if exists "Authenticated users can update own reviews" on public.reviews;

create policy "Allow public reads" on public.reviews
  for select to public
  using (true);

create policy "Allow public inserts for reviews" on public.reviews
  for insert to public
  with check (true);

create policy "Authenticated users can update own reviews" on public.reviews
  for update to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);
