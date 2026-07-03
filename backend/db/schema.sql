-- =====================================================================
-- TEN Internship Management System — Postgres schema (Supabase)
-- Run this in the Supabase SQL editor, or via `supabase db push`.
-- =====================================================================

create extension if not exists "uuid-ossp";
create extension if not exists pgcrypto;

-- ---------------------------------------------------------------------
-- Roles & domains
-- ---------------------------------------------------------------------

create type user_role as enum ('intern', 'scrum_master', 'tech_director', 'hr_admin');

create table domains (
  id uuid primary key default gen_random_uuid(),
  name text unique not null,
  short_code text unique not null,        -- e.g. 'JAVA', 'FSD', 'UIUX'
  created_at timestamptz not null default now()
);

-- One row per domain; the source of truth for Employee ID auto-increment.
-- Locked with SELECT ... FOR UPDATE inside next_employee_sequence() below
-- to guarantee no two interns in the same domain ever collide.
create table employee_id_sequences (
  domain_short_code text primary key references domains(short_code),
  last_value integer not null default 0
);

create or replace function next_employee_sequence(p_short_code text)
returns integer
language plpgsql
as $$
declare
  v_next integer;
begin
  update employee_id_sequences
  set last_value = last_value + 1
  where domain_short_code = p_short_code
  returning last_value into v_next;

  if v_next is null then
    raise exception 'Unknown domain short code: %', p_short_code;
  end if;

  return v_next;
end;
$$;

-- ---------------------------------------------------------------------
-- Users (interns, scrum masters, tech directors, HR/admin)
-- ---------------------------------------------------------------------

create table users (
  id uuid primary key default gen_random_uuid(),
  auth_id uuid unique references auth.users(id) on delete cascade,
  employee_id text unique not null,
  name text not null,
  email text unique not null,
  role user_role not null,
  domain text not null,
  scrum_master_id uuid references users(id),
  profile_photo_url text,
  phone text,
  bio text,
  skills text[],
  github_url text,
  linkedin_url text,
  portfolio_url text,
  resume_url text,
  joining_date date not null default current_date,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

create index idx_users_role on users(role);
create index idx_users_domain on users(domain);
create index idx_users_scrum_master on users(scrum_master_id);
create index idx_users_employee_id on users(employee_id);

-- ---------------------------------------------------------------------
-- Tasks
-- ---------------------------------------------------------------------

create type task_status as enum (
  'not_started', 'in_progress', 'submitted', 'changes_requested', 'approved', 'completed'
);
create type task_priority as enum ('low', 'medium', 'high', 'urgent');
create type task_difficulty as enum ('easy', 'medium', 'hard');

create table tasks (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text not null,
  priority task_priority not null default 'medium',
  difficulty task_difficulty not null default 'medium',
  assigned_date date not null default current_date,
  deadline date not null,
  estimated_hours numeric(5,2),
  status task_status not null default 'not_started',
  assignee_id uuid not null references users(id) on delete cascade,
  domain text not null,
  github_repo text,
  resources text[],
  documentation_links text[],
  reference_images text[],
  required_deliverables text[],
  created_by uuid references users(id),
  created_at timestamptz not null default now()
);

create index idx_tasks_assignee on tasks(assignee_id);
create index idx_tasks_status on tasks(status);
create index idx_tasks_deadline on tasks(deadline);
create index idx_tasks_domain on tasks(domain);

-- Assignment log (supports "assign to team/domain" fanning out to many rows in `tasks`,
-- while keeping a record of the original assignment action)
create table task_assignments (
  id uuid primary key default gen_random_uuid(),
  task_id uuid not null references tasks(id) on delete cascade,
  assigned_by uuid not null references users(id),
  assignment_scope text not null check (assignment_scope in ('individual', 'multiple', 'domain', 'team')),
  created_at timestamptz not null default now()
);

-- ---------------------------------------------------------------------
-- Task submissions
-- ---------------------------------------------------------------------

create table task_submissions (
  id uuid primary key default gen_random_uuid(),
  task_id uuid not null references tasks(id) on delete cascade,
  submitted_by uuid not null references users(id),
  version_number integer not null default 1,
  github_repo text,
  screenshot_url text,
  zip_file_url text,
  notes text,
  submitted_at timestamptz not null default now()
);

create index idx_submissions_task on task_submissions(task_id);

-- ---------------------------------------------------------------------
-- Reviews (Scrum Master feedback on a submission)
-- ---------------------------------------------------------------------

create table reviews (
  id uuid primary key default gen_random_uuid(),
  task_id uuid not null references tasks(id) on delete cascade,
  submission_id uuid references task_submissions(id) on delete set null,
  reviewer_id uuid not null references users(id),
  decision text not null check (decision in ('approved', 'changes_requested', 'rejected')),
  comments text,
  rating smallint check (rating between 1 and 5),
  created_at timestamptz not null default now()
);

create index idx_reviews_task on reviews(task_id);

-- ---------------------------------------------------------------------
-- Attendance
-- ---------------------------------------------------------------------

create type attendance_status as enum ('present', 'absent', 'leave', 'late', 'half_day');

create table attendance (
  id uuid primary key default gen_random_uuid(),
  intern_id uuid not null references users(id) on delete cascade,
  date date not null,
  status attendance_status not null,
  marked_by uuid references users(id),
  created_at timestamptz not null default now(),
  unique (intern_id, date)
);

create index idx_attendance_intern on attendance(intern_id);
create index idx_attendance_date on attendance(date);

-- ---------------------------------------------------------------------
-- Notifications & announcements
-- ---------------------------------------------------------------------

create table notifications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references users(id) on delete cascade,
  title text not null,
  body text not null,
  type text not null check (type in ('task', 'attendance', 'announcement', 'review', 'meeting')),
  read boolean not null default false,
  created_at timestamptz not null default now()
);

create index idx_notifications_user on notifications(user_id, read);

create table announcements (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  body text not null,
  created_by uuid not null references users(id),
  domain text,          -- null = org-wide
  created_at timestamptz not null default now()
);

-- ---------------------------------------------------------------------
-- Daily stand-ups
-- ---------------------------------------------------------------------

create table standups (
  id uuid primary key default gen_random_uuid(),
  intern_id uuid not null references users(id) on delete cascade,
  date date not null default current_date,
  yesterday text,
  today text,
  blockers text,
  reviewed_by uuid references users(id),
  created_at timestamptz not null default now(),
  unique (intern_id, date)
);

-- ---------------------------------------------------------------------
-- Messages (chat)
-- ---------------------------------------------------------------------

create table messages (
  id uuid primary key default gen_random_uuid(),
  sender_id uuid not null references users(id),
  channel_type text not null check (channel_type in ('private', 'group', 'domain', 'announcement')),
  channel_id text not null,   -- e.g. domain short code, group uuid, or `${user1}_${user2}` for private
  content text,
  file_url text,
  created_at timestamptz not null default now()
);

create index idx_messages_channel on messages(channel_id, created_at);

-- ---------------------------------------------------------------------
-- Files (generic upload registry — screenshots, resumes, certificates, etc.)
-- ---------------------------------------------------------------------

create table files (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references users(id) on delete cascade,
  bucket text not null,          -- Supabase Storage bucket name
  path text not null,
  mime_type text,
  size_bytes bigint,
  purpose text,                  -- 'task_submission' | 'resume' | 'certificate' | 'avatar' | ...
  created_at timestamptz not null default now()
);

-- ---------------------------------------------------------------------
-- Certificates & offer letters
-- ---------------------------------------------------------------------

create table certificates (
  id uuid primary key default gen_random_uuid(),
  intern_id uuid not null references users(id) on delete cascade,
  type text not null check (type in ('offer_letter', 'completion_certificate')),
  file_url text,
  issued_by uuid references users(id),
  issued_at timestamptz not null default now()
);

-- ---------------------------------------------------------------------
-- Reports (generated report registry — for download history)
-- ---------------------------------------------------------------------

create table reports (
  id uuid primary key default gen_random_uuid(),
  generated_by uuid not null references users(id),
  report_type text not null check (
    report_type in ('daily', 'weekly', 'monthly', 'performance', 'attendance', 'task_completion')
  ),
  scope text,                    -- domain, team, or 'organization'
  file_url text,
  created_at timestamptz not null default now()
);

-- ---------------------------------------------------------------------
-- Seed: domains referenced in the spec
-- ---------------------------------------------------------------------

insert into domains (name, short_code) values
  ('Java Development', 'JAVA'),
  ('Full Stack Development', 'FSD'),
  ('UI/UX Design', 'UIUX'),
  ('Python', 'PY'),
  ('AI/ML', 'AI'),
  ('Data Science', 'DS'),
  ('Cyber Security', 'CYBER'),
  ('DevOps', 'DEVOPS'),
  ('Digital Marketing', 'DM'),
  ('Graphic Design', 'GD'),
  ('Video Editing', 'VE'),
  ('Content Writing', 'CW')
on conflict do nothing;

insert into employee_id_sequences (domain_short_code, last_value)
select short_code, 0 from domains
on conflict do nothing;

-- ---------------------------------------------------------------------
-- Row Level Security — enable and add baseline policies.
-- Extend these per-table before going to production; this is a starting
-- point that lets authenticated users read their own row and admins/tech
-- directors read everything.
-- ---------------------------------------------------------------------

alter table users enable row level security;
alter table tasks enable row level security;
alter table attendance enable row level security;
alter table notifications enable row level security;

create policy "Users can read their own profile"
  on users for select
  using (auth_id = auth.uid());

create policy "Admins and directors can read all users"
  on users for select
  using (
    exists (
      select 1 from users u
      where u.auth_id = auth.uid()
      and u.role in ('hr_admin', 'tech_director')
    )
  );

create policy "Interns can read their own tasks"
  on tasks for select
  using (
    assignee_id in (select id from users where auth_id = auth.uid())
    or exists (
      select 1 from users u
      where u.auth_id = auth.uid()
      and u.role in ('scrum_master', 'tech_director', 'hr_admin')
    )
  );
