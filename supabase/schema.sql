-- Jalankan SQL ini di Supabase SQL Editor untuk menyiapkan tabel tasks & keamanan RLS

create extension if not exists "pgcrypto";

create table if not exists public.tasks (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  title text not null,
  notes text default '',
  category text not null check (category in ('Daily', 'Campus', 'Work')),
  priority text not null check (priority in ('urgent', 'med', 'low')),
  status text not null check (status in ('todo', 'in_progress', 'done')),
  due_date date,
  pinned boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists tasks_user_id_idx on public.tasks (user_id);
create index if not exists tasks_due_date_idx on public.tasks (due_date);

-- Aktifkan Row Level Security (RLS)
alter table public.tasks enable row level security;

-- Policy: user hanya dapat melihat, menambah, mengubah, dan menghapus task miliknya sendiri
create policy "Users can view their own tasks"
  on public.tasks for select
  using (auth.uid() = user_id);

create policy "Users can insert their own tasks"
  on public.tasks for insert
  with check (auth.uid() = user_id);

create policy "Users can update their own tasks"
  on public.tasks for update
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

create policy "Users can delete their own tasks"
  on public.tasks for delete
  using (auth.uid() = user_id);

-- Trigger otomatis memperbarui updated_at
create or replace function public.set_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

drop trigger if exists tasks_set_updated_at on public.tasks;
create trigger tasks_set_updated_at
  before update on public.tasks
  for each row
  execute function public.set_updated_at();
