-- Run this in Supabase Dashboard → SQL Editor

-- Profiles (extends auth.users)
create table if not exists public.profiles (
  id uuid references auth.users on delete cascade primary key,
  name text,
  email text,
  phone text,
  medical_college text,
  city text,
  avatar_url text,
  created_at timestamptz default now() not null,
  updated_at timestamptz default now() not null
);

alter table public.profiles enable row level security;

create policy "Profiles are viewable by everyone"
  on public.profiles for select using (true);

create policy "Users can insert own profile"
  on public.profiles for insert with check (auth.uid() = id);

create policy "Users can update own profile"
  on public.profiles for update using (auth.uid() = id);

-- Testimonials
create table if not exists public.testimonials (
  id uuid default gen_random_uuid() primary key,
  name text not null,
  city text not null,
  medical_college text not null,
  rating integer not null check (rating >= 1 and rating <= 5),
  message text not null,
  created_at timestamptz default now() not null
);

alter table public.testimonials enable row level security;

create policy "Testimonials are viewable by everyone"
  on public.testimonials for select using (true);

create policy "Anyone can insert testimonials"
  on public.testimonials for insert with check (true);

-- Contact messages
create table if not exists public.contact_messages (
  id uuid default gen_random_uuid() primary key,
  name text not null,
  email text not null,
  phone text not null,
  subject text not null,
  message text not null,
  created_at timestamptz default now() not null
);

alter table public.contact_messages enable row level security;

create policy "Anyone can insert contact messages"
  on public.contact_messages for insert with check (true);

-- Auto-create profile on signup
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = public
as $$
begin
  insert into public.profiles (id, name, email, phone)
  values (
    new.id,
    coalesce(new.raw_user_meta_data->>'full_name', ''),
    new.email,
    coalesce(new.raw_user_meta_data->>'phone', '')
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- Avatars storage bucket
insert into storage.buckets (id, name, public)
values ('avatars', 'avatars', true)
on conflict (id) do nothing;

create policy "Avatar images are publicly accessible"
  on storage.objects for select
  using (bucket_id = 'avatars');

create policy "Users can upload own avatar"
  on storage.objects for insert
  with check (bucket_id = 'avatars' and auth.uid()::text = (storage.foldername(name))[1]);

create policy "Users can update own avatar"
  on storage.objects for update
  using (bucket_id = 'avatars' and auth.uid()::text = (storage.foldername(name))[1]);

-- Seed testimonials (safe to re-run)
insert into public.testimonials (name, city, medical_college, rating, message, created_at)
select * from (values
  ('Ahmed Hassan', 'Lahore', 'King Edward Medical University', 5, 'Masoom Medicos transformed my exam preparation. The lectures are clear, concise, and perfectly aligned with our curriculum. Highly recommended!', '2025-01-15T10:00:00Z'::timestamptz),
  ('Sana Malik', 'Karachi', 'Dow University of Health Sciences', 5, 'The practice tests helped me identify my weak areas. I improved my scores significantly within just two months of using the platform.', '2025-02-20T14:30:00Z'::timestamptz),
  ('Usman Khan', 'Islamabad', 'Rawalpindi Medical University', 4, 'Great platform for Pakistani medical students. The faculty is knowledgeable and the content is regularly updated. Worth every rupee!', '2025-03-10T09:15:00Z'::timestamptz),
  ('Hira Sheikh', 'Faisalabad', 'Punjab Medical College', 5, 'I love the progress tracking feature. Being able to see my improvement over time keeps me motivated to study harder every day.', '2025-04-05T16:45:00Z'::timestamptz),
  ('Bilal Ahmed', 'Multan', 'Nishtar Medical University', 4, 'The anatomy lectures are exceptional. Dr. Masoom explains complex topics in a way that makes them easy to understand and remember.', '2025-05-12T11:20:00Z'::timestamptz),
  ('Zainab Ali', 'Peshawar', 'Khyber Medical University', 5, 'As a student from KPK, finding quality resources was always a challenge. Masoom Medicos made top-tier education accessible to me.', '2025-06-01T08:00:00Z'::timestamptz)
) as v(name, city, medical_college, rating, message, created_at)
where not exists (select 1 from public.testimonials limit 1);
