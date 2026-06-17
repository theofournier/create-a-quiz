-- =============================================================
-- Seed — demo general-knowledge quiz
-- Mirrors the mock data (src/lib/mock/) so the Supabase layer can
-- be tested without touching the UI.
--
-- Fixed UUIDs for reproducibility (prefix = table):
--   a0... quiz      b0... session
--   c0... questions d0... choices   e0... players
-- =============================================================

-- ─── Cleanup (reverse FK order) ─────────────────────────────
truncate table answers  restart identity cascade;
truncate table players  restart identity cascade;
truncate table sessions restart identity cascade;
truncate table choices  restart identity cascade;
truncate table questions restart identity cascade;
truncate table quizzes  restart identity cascade;

-- ─── Quiz ───────────────────────────────────────────────────
insert into quizzes (id, title, status, created_at) values
(
  'a0000000-0000-0000-0000-000000000001',
  'General Knowledge Quiz — Demo',
  'ready',
  '2025-01-10T10:00:00Z'
);

-- ─── Questions (8, one per type) ────────────────────────────
insert into questions
  (id, quiz_id, position, type, question_text,
   image_url, image_blur, time_limit, points, target_number, speaker, created_at)
values
-- 1 · Multiple choice
(
  'c0000000-0000-0000-0000-000000000001',
  'a0000000-0000-0000-0000-000000000001',
  1, 'multiple_choice',
  'In what year did the first man walk on the Moon?',
  null, false, 20, 1000, null, null,
  '2025-01-10T10:05:00Z'
),
-- 2 · True / False
(
  'c0000000-0000-0000-0000-000000000002',
  'a0000000-0000-0000-0000-000000000001',
  2, 'true_false',
  'The Great Wall of China is visible to the naked eye from space.',
  null, false, 10, 1000, null, null,
  '2025-01-10T10:05:00Z'
),
-- 3 · Estimation
(
  'c0000000-0000-0000-0000-000000000003',
  'a0000000-0000-0000-0000-000000000001',
  3, 'estimation',
  'How tall is the Eiffel Tower, in meters (antennas included)?',
  null, false, 30, 1000, 330, null,
  '2025-01-10T10:05:00Z'
),
-- 4 · Who said it
(
  'c0000000-0000-0000-0000-000000000004',
  'a0000000-0000-0000-0000-000000000001',
  4, 'who_said_it',
  '“Imagination is more important than knowledge.”',
  null, false, 20, 1000, null, 'albert einstein',
  '2025-01-10T10:05:00Z'
),
-- 5 · Mystery photo
(
  'c0000000-0000-0000-0000-000000000005',
  'a0000000-0000-0000-0000-000000000001',
  5, 'mystery_photo',
  'Which monument is hidden behind this blur?',
  null, true, 30, 1000, null, null,
  '2025-01-10T10:05:00Z'
),
-- 6 · Great debate (poll)
(
  'c0000000-0000-0000-0000-000000000006',
  'a0000000-0000-0000-0000-000000000001',
  6, 'great_debate',
  'Pineapple on pizza: for or against?',
  null, false, 20, 0, null, null,
  '2025-01-10T10:05:00Z'
),
-- 7 · Audience (poll)
(
  'c0000000-0000-0000-0000-000000000007',
  'a0000000-0000-0000-0000-000000000001',
  7, 'audience',
  'What is your favorite time of day?',
  null, false, 20, 0, null, null,
  '2025-01-10T10:05:00Z'
),
-- 8 · Prediction (poll)
(
  'c0000000-0000-0000-0000-000000000008',
  'a0000000-0000-0000-0000-000000000001',
  8, 'prediction',
  'In your opinion, what score will the big winner of this quiz get?',
  null, false, 60, 0, null, null,
  '2025-01-10T10:05:00Z'
);

-- ─── Choices ────────────────────────────────────────────────
insert into choices (id, question_id, label, is_correct, position) values
-- Q1 · Multiple choice
('d0000000-0000-0000-0000-000000000001', 'c0000000-0000-0000-0000-000000000001', '1965',              false, 0),
('d0000000-0000-0000-0000-000000000002', 'c0000000-0000-0000-0000-000000000001', '1969',              true,  1),
('d0000000-0000-0000-0000-000000000003', 'c0000000-0000-0000-0000-000000000001', '1972',              false, 2),
('d0000000-0000-0000-0000-000000000004', 'c0000000-0000-0000-0000-000000000001', '1958',              false, 3),
-- Q2 · True / False
('d0000000-0000-0000-0000-000000000005', 'c0000000-0000-0000-0000-000000000002', 'True',              false, 0),
('d0000000-0000-0000-0000-000000000006', 'c0000000-0000-0000-0000-000000000002', 'False',             true,  1),
-- Q4 · Who said it
('d0000000-0000-0000-0000-000000000007', 'c0000000-0000-0000-0000-000000000004', 'Albert Einstein',   true,  0),
('d0000000-0000-0000-0000-000000000008', 'c0000000-0000-0000-0000-000000000004', 'Isaac Newton',      false, 1),
-- Q5 · Mystery photo
('d0000000-0000-0000-0000-000000000009', 'c0000000-0000-0000-0000-000000000005', 'Eiffel Tower',          true,  0),
('d0000000-0000-0000-0000-000000000010', 'c0000000-0000-0000-0000-000000000005', 'Big Ben',              false, 1),
('d0000000-0000-0000-0000-000000000011', 'c0000000-0000-0000-0000-000000000005', 'Colosseum',            false, 2),
('d0000000-0000-0000-0000-000000000012', 'c0000000-0000-0000-0000-000000000005', 'Statue of Liberty',    false, 3),
-- Q6 · Great debate
('d0000000-0000-0000-0000-000000000013', 'c0000000-0000-0000-0000-000000000006', 'For, obviously',    false, 0),
('d0000000-0000-0000-0000-000000000014', 'c0000000-0000-0000-0000-000000000006', 'Against, never',    false, 1),
-- Q7 · Audience
('d0000000-0000-0000-0000-000000000015', 'c0000000-0000-0000-0000-000000000007', 'Morning',           false, 0),
('d0000000-0000-0000-0000-000000000016', 'c0000000-0000-0000-0000-000000000007', 'Afternoon',         false, 1),
('d0000000-0000-0000-0000-000000000017', 'c0000000-0000-0000-0000-000000000007', 'Evening',           false, 2);

-- ─── Session (initial state: waiting room) ──────────────────
insert into sessions
  (id, quiz_id, session_code, status, current_question_id, question_started_at,
   host_pin, started_at, ended_at)
values
(
  'b0000000-0000-0000-0000-000000000001',
  'a0000000-0000-0000-0000-000000000001',
  'QUIZ2025',
  'waiting', null, null,
  '4827', null, null
);

-- ─── Players (12 sample names) ──────────────────────────────
-- Ranks derived from scores; recomputed by the server after each question.
insert into players
  (id, session_id, nickname, total_score, rank, joined_at)
values
('e0000000-0000-0000-0000-000000000001', 'b0000000-0000-0000-0000-000000000001', 'Camille',         8420,  1, '2025-01-15T20:18:00Z'),
('e0000000-0000-0000-0000-000000000002', 'b0000000-0000-0000-0000-000000000001', 'Lucas',           8110,  2, '2025-01-15T20:18:09Z'),
('e0000000-0000-0000-0000-000000000003', 'b0000000-0000-0000-0000-000000000001', 'Ines',            7960,  3, '2025-01-15T20:18:18Z'),
('e0000000-0000-0000-0000-000000000004', 'b0000000-0000-0000-0000-000000000001', 'Bernard',         7540,  4, '2025-01-15T20:18:27Z'),
('e0000000-0000-0000-0000-000000000005', 'b0000000-0000-0000-0000-000000000001', 'Sophie & Marc',   7320,  5, '2025-01-15T20:18:36Z'),
('e0000000-0000-0000-0000-000000000006', 'b0000000-0000-0000-0000-000000000001', 'Team Quiz',       7050,  6, '2025-01-15T20:18:45Z'),
('e0000000-0000-0000-0000-000000000007', 'b0000000-0000-0000-0000-000000000001', 'You (Camille)',   6890,  7, '2025-01-15T20:18:54Z'),
('e0000000-0000-0000-0000-000000000008', 'b0000000-0000-0000-0000-000000000001', 'Jeanne',          6610,  8, '2025-01-15T20:19:03Z'),
('e0000000-0000-0000-0000-000000000009', 'b0000000-0000-0000-0000-000000000001', 'Patrick',         6400,  9, '2025-01-15T20:19:12Z'),
('e0000000-0000-0000-0000-000000000010', 'b0000000-0000-0000-0000-000000000001', 'Lea & Tom',       6180, 10, '2025-01-15T20:19:21Z'),
('e0000000-0000-0000-0000-000000000011', 'b0000000-0000-0000-0000-000000000001', 'The Champions',   5990, 11, '2025-01-15T20:19:30Z'),
('e0000000-0000-0000-0000-000000000012', 'b0000000-0000-0000-0000-000000000001', 'Kevin',           5820, 12, '2025-01-15T20:19:39Z');

-- Answers: not pre-seeded — created dynamically by players.
-- Distributions show 0% at start, which is correct for a real session.
-- Replaying the game is enough to populate them.
