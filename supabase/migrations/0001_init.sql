-- =============================================================
-- Live Quiz — full database schema
-- =============================================================

-- ─── Enums ───────────────────────────────────────────────────

create type question_type as enum (
  'multiple_choice', 'true_false', 'estimation', 'who_said_it',
  'mystery_photo', 'great_debate', 'audience', 'prediction'
);

create type session_status as enum (
  'waiting', 'question_active', 'reveal', 'leaderboard', 'finished'
);

create type quiz_status as enum ('draft', 'ready', 'archived');

-- ─── Tables ──────────────────────────────────────────────────

create table quizzes (
  id         uuid primary key default gen_random_uuid(),
  title      text not null,
  status     quiz_status default 'draft',
  created_at timestamptz default now()
);

create table questions (
  id            uuid primary key default gen_random_uuid(),
  quiz_id       uuid references quizzes(id) on delete cascade,
  position      int not null,
  type          question_type not null,
  question_text text not null,
  image_url     text,
  image_blur    boolean default false,   -- mystery_photo
  time_limit    int default 20,          -- seconds
  points        int default 1000,        -- 0 for polls
  target_number numeric,                 -- estimation: hidden target
  speaker       text,                    -- who_said_it
  created_at    timestamptz default now()
);

create table choices (
  id          uuid primary key default gen_random_uuid(),
  question_id uuid references questions(id) on delete cascade,
  label       text not null,
  is_correct  boolean default false,
  position    int not null
);

create table sessions (
  id                  uuid primary key default gen_random_uuid(),
  quiz_id             uuid references quizzes(id) on delete cascade,
  session_code        text unique not null,
  status              session_status default 'waiting',
  current_question_id uuid references questions(id) on delete set null,
  question_started_at timestamptz,
  host_pin            text not null,
  started_at          timestamptz,
  ended_at            timestamptz
);

create table players (
  id           uuid primary key default gen_random_uuid(),
  session_id   uuid references sessions(id) on delete cascade,
  nickname     text not null,
  total_score  int default 0,
  rank         int,
  joined_at    timestamptz default now()
);

create table answers (
  id             uuid primary key default gen_random_uuid(),
  session_id     uuid references sessions(id) on delete cascade,
  question_id    uuid references questions(id) on delete cascade,
  player_id      uuid references players(id) on delete cascade,
  choice_id      uuid references choices(id) on delete set null,
  numeric_value  numeric,
  text_value     text,
  response_time  float not null,
  score_earned   int default 0,
  answered_at    timestamptz default now(),
  unique(session_id, question_id, player_id)
);

-- ─── Index ───────────────────────────────────────────────────

create index on answers (session_id);
create index on answers (session_id, question_id);
create index on answers (player_id);
create index on players (session_id);
create index on sessions (quiz_id);
create index on sessions (session_code);

-- ─── Row Level Security ──────────────────────────────────────

alter table quizzes   enable row level security;
alter table questions enable row level security;
alter table choices   enable row level security;
alter table sessions  enable row level security;
alter table players   enable row level security;
alter table answers   enable row level security;

-- Public read
create policy "public read quizzes"    on quizzes    for select using (true);
create policy "public read questions"  on questions  for select using (true);
create policy "public read choices"    on choices    for select using (true);
create policy "public read sessions"   on sessions   for select using (true);
create policy "public read players"    on players    for select using (true);
create policy "public read answers"    on answers    for select using (true);

-- Public insert (players join and answer without an account)
create policy "public insert players"  on players  for insert with check (true);
create policy "public insert answers"  on answers  for insert with check (true);

-- Public session updates (host via anon key)
create policy "public update sessions"
  on sessions for update using (true) with check (true);

-- Admin (authenticated) write
create policy "admin insert quizzes"   on quizzes   for insert to authenticated with check (true);
create policy "admin update quizzes"   on quizzes   for update to authenticated using (true) with check (true);

create policy "admin insert questions" on questions for insert to authenticated with check (true);
create policy "admin update questions" on questions for update to authenticated using (true) with check (true);
create policy "admin delete questions" on questions for delete to authenticated using (true);

create policy "admin insert choices"   on choices   for insert to authenticated with check (true);
create policy "admin update choices"   on choices   for update to authenticated using (true) with check (true);
create policy "admin delete choices"   on choices   for delete to authenticated using (true);

create policy "admin insert sessions"  on sessions  for insert to authenticated with check (true);
create policy "admin delete sessions"  on sessions  for delete to authenticated using (true);

create policy "admin delete players"   on players   for delete to authenticated using (true);

-- ─── Realtime ────────────────────────────────────────────────

alter publication supabase_realtime add table sessions;
alter publication supabase_realtime add table answers;
alter publication supabase_realtime add table players;

-- ─── Storage ─────────────────────────────────────────────────

insert into storage.buckets (id, name, public)
values ('quiz-images', 'quiz-images', true)
on conflict (id) do nothing;
