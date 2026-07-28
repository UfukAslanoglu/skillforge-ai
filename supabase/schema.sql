-- SkillForge AI — Supabase schema
-- Run this once in the Supabase SQL editor (Project → SQL Editor → New query).
-- Safe to re-run: uses "if not exists" / "or replace" where possible.

-- 1. Profiles ---------------------------------------------------------------
-- One row per authenticated user, created automatically on sign-up via trigger.
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  name text not null default 'Learner',
  title text,
  location text,
  bio text,
  avatar_url text,
  level integer not null default 1,
  xp integer not null default 0,
  xp_to_next_level integer not null default 1000,
  streak integer not null default 0,
  skills text[] not null default '{}',
  languages text[] not null default '{}',
  social_links jsonb not null default '[]',
  created_at timestamptz not null default now()
);

alter table public.profiles enable row level security;

drop policy if exists "Profiles are viewable by owner" on public.profiles;
create policy "Profiles are viewable by owner" on public.profiles
  for select using (auth.uid() = id);

drop policy if exists "Profiles are editable by owner" on public.profiles;
create policy "Profiles are editable by owner" on public.profiles
  for update using (auth.uid() = id);

drop policy if exists "Profiles are insertable by owner" on public.profiles;
create policy "Profiles are insertable by owner" on public.profiles
  for insert with check (auth.uid() = id);

-- Auto-create a profile row whenever a new auth user signs up.
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, name)
  values (new.id, coalesce(new.raw_user_meta_data->>'name', split_part(new.email, '@', 1)));
  return new;
end;
$$ language plpgsql security definer;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- 2. Projects -----------------------------------------------------------
create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  name text not null,
  description text not null default '',
  status text not null default 'not-started',
  priority text not null default 'medium',
  progress integer not null default 0,
  tags text[] not null default '{}',
  tech_stack text[] not null default '{}',
  deadline timestamptz,
  github_url text,
  live_url text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.projects enable row level security;

drop policy if exists "Projects are managed by owner" on public.projects;
create policy "Projects are managed by owner" on public.projects
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- 3. Tasks ----------------------------------------------------------------
create table if not exists public.tasks (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  project_id uuid references public.projects(id) on delete set null,
  title text not null,
  description text,
  column_key text not null default 'backlog',
  priority text not null default 'medium',
  due_date timestamptz,
  reminder boolean not null default false,
  created_at timestamptz not null default now()
);

alter table public.tasks enable row level security;

drop policy if exists "Tasks are managed by owner" on public.tasks;
create policy "Tasks are managed by owner" on public.tasks
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- 4. Habits + completions --------------------------------------------------
create table if not exists public.habits (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  name text not null,
  icon text not null default 'Flame',
  color text not null default 'primary',
  target_days integer[] not null default '{0,1,2,3,4,5,6}',
  created_at timestamptz not null default now()
);

alter table public.habits enable row level security;

drop policy if exists "Habits are managed by owner" on public.habits;
create policy "Habits are managed by owner" on public.habits
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create table if not exists public.habit_completions (
  id uuid primary key default gen_random_uuid(),
  habit_id uuid not null references public.habits(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  completed_on date not null default current_date,
  unique (habit_id, completed_on)
);

alter table public.habit_completions enable row level security;

drop policy if exists "Habit completions are managed by owner" on public.habit_completions;
create policy "Habit completions are managed by owner" on public.habit_completions
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- 5. Notes ------------------------------------------------------------------
create table if not exists public.notes (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  title text not null default 'Untitled note',
  content text not null default '',
  tags text[] not null default '{}',
  pinned boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.notes enable row level security;

drop policy if exists "Notes are managed by owner" on public.notes;
create policy "Notes are managed by owner" on public.notes
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- 6. Roadmap progress --------------------------------------------------------
-- Lessons themselves stay as static seed data in the app; we only persist
-- which lesson ids the user has completed.
create table if not exists public.roadmap_progress (
  user_id uuid not null references auth.users(id) on delete cascade,
  lesson_id text not null,
  completed_at timestamptz not null default now(),
  primary key (user_id, lesson_id)
);

alter table public.roadmap_progress enable row level security;

drop policy if exists "Roadmap progress is managed by owner" on public.roadmap_progress;
create policy "Roadmap progress is managed by owner" on public.roadmap_progress
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- 7. Keep updated_at fresh ---------------------------------------------------
create or replace function public.set_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

drop trigger if exists set_projects_updated_at on public.projects;
create trigger set_projects_updated_at before update on public.projects
  for each row execute procedure public.set_updated_at();

drop trigger if exists set_notes_updated_at on public.notes;
create trigger set_notes_updated_at before update on public.notes
  for each row execute procedure public.set_updated_at();
