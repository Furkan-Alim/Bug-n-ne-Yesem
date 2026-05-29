-- Supabase SQL Editor'da çalıştır (mevcut user_preferences tablosuna ek)

-- 1) Profiller
create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  name text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.profiles enable row level security;

drop policy if exists "profiles_select_own" on public.profiles;
create policy "profiles_select_own"
  on public.profiles for select
  using (auth.uid() = id);

drop policy if exists "profiles_insert_own" on public.profiles;
create policy "profiles_insert_own"
  on public.profiles for insert
  with check (auth.uid() = id);

drop policy if exists "profiles_update_own" on public.profiles;
create policy "profiles_update_own"
  on public.profiles for update
  using (auth.uid() = id);

-- Yeni kayıtta otomatik profil
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, name)
  values (
    new.id,
    coalesce(new.raw_user_meta_data ->> 'name', '')
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- Mevcut kullanıcılar için profil satırı (metadata'dan)
insert into public.profiles (id, name)
select
  id,
  coalesce(raw_user_meta_data ->> 'name', split_part(email, '@', 1), '')
from auth.users
on conflict (id) do nothing;

-- 2) Favoriler
create table if not exists public.user_favorites (
  user_id uuid not null references auth.users (id) on delete cascade,
  food_id text not null,
  created_at timestamptz not null default now(),
  primary key (user_id, food_id)
);

alter table public.user_favorites enable row level security;

drop policy if exists "favorites_select_own" on public.user_favorites;
create policy "favorites_select_own"
  on public.user_favorites for select
  using (auth.uid() = user_id);

drop policy if exists "favorites_insert_own" on public.user_favorites;
create policy "favorites_insert_own"
  on public.user_favorites for insert
  with check (auth.uid() = user_id);

drop policy if exists "favorites_delete_own" on public.user_favorites;
create policy "favorites_delete_own"
  on public.user_favorites for delete
  using (auth.uid() = user_id);

-- 3) Öneri geçmişi
create table if not exists public.suggestion_history (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  food_ids text[] not null default '{}',
  source text not null check (source in ('wizard', 'random')),
  preferences jsonb,
  created_at timestamptz not null default now()
);

create index if not exists suggestion_history_user_created_idx
  on public.suggestion_history (user_id, created_at desc);

alter table public.suggestion_history enable row level security;

drop policy if exists "history_select_own" on public.suggestion_history;
create policy "history_select_own"
  on public.suggestion_history for select
  using (auth.uid() = user_id);

drop policy if exists "history_insert_own" on public.suggestion_history;
create policy "history_insert_own"
  on public.suggestion_history for insert
  with check (auth.uid() = user_id);
