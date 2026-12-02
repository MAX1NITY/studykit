-- Attempts at the authored practice exam.
--
-- The questions themselves are not in the database: they are fixed content
-- that ships with the app, the same paper for everyone, so there is nothing
-- per-user to store about them and no way for the bank and the database to
-- drift apart. Only what the student did is recorded here.
create table if not exists public.practice_attempts (
  id               uuid primary key default gen_random_uuid(),
  user_id          uuid not null references auth.users (id) on delete cascade,
  exam_id          text not null default 'core1-exam-1',
  seconds_allowed  integer not null default 5400,
  started_at       timestamptz not null default now(),
  submitted_at     timestamptz,
  -- Percent of the marks available, partial credit included. Deliberately not
  -- dressed up as a 100-900 CompTIA scaled score: that scale is proprietary
  -- and a percentage does not convert into it.
  score_percent    numeric(5,2),
  -- Answers as given, question id to response. Marked only on submit, so a
  -- paper in progress carries no marks at all.
  answers          jsonb not null default '{}'::jsonb,
  answers_saved_at timestamptz,
  -- Per-question result, written once when the paper is marked.
  marks            jsonb,
  created_at       timestamptz not null default now()
);

create index if not exists practice_attempts_user_idx
  on public.practice_attempts (user_id, started_at desc);

alter table public.practice_attempts enable row level security;

create policy practice_attempts_owner on public.practice_attempts
  for all to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);
