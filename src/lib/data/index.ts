import type { Quiz, Question, Choice, Session, Player, Answer, QuestionType } from '$lib/types';
import { supabase } from '$lib/supabaseClient';

/* ─── Reads ──────────────────────────────────────────────────────────────── */

/* ---- Quiz ---- */
export async function getQuiz(): Promise<Quiz> {
	const session = await getSession();
	return getQuizById(session.quiz_id);
}

/* ---- Questions & choices ---- */
export async function getQuestions(): Promise<Question[]> {
	const quiz = await getQuiz();
	const { data, error } = await supabase
		.from('questions')
		.select('*')
		.eq('quiz_id', quiz.id)
		.order('position');
	if (error) throw error;
	return (data ?? []) as Question[];
}

export async function getQuestion(id: string): Promise<Question | undefined> {
	const { data, error } = await supabase
		.from('questions')
		.select('*')
		.eq('id', id)
		.maybeSingle();
	if (error) throw error;
	return (data as Question) ?? undefined;
}

export async function getChoices(questionId: string): Promise<Choice[]> {
	const { data, error } = await supabase
		.from('choices')
		.select('*')
		.eq('question_id', questionId)
		.order('position');
	if (error) throw error;
	return (data ?? []) as Choice[];
}

/* ---- Session ---- */
/* Returns the most-recent non-finished session. Used by the no-arg legacy reads;
   prefer getSessionByCode / getSessionById when a specific session is known. */
export async function getSession(): Promise<Session> {
	const { data, error } = await supabase
		.from('sessions')
		.select('*')
		.neq('status', 'finished')
		.order('started_at', { ascending: false, nullsFirst: false })
		.limit(1)
		.single();
	if (error) throw error;
	return data as Session;
}

export async function getSessionByCode(code: string): Promise<Session> {
	const { data, error } = await supabase
		.from('sessions')
		.select('*')
		.eq('session_code', code.toUpperCase())
		.order('started_at', { ascending: false, nullsFirst: false })
		.limit(1)
		.single();
	if (error) throw error;
	return data as Session;
}

export async function getCurrentQuestion(): Promise<Question | undefined> {
	const session = await getSession();
	return session.current_question_id ? getQuestion(session.current_question_id) : undefined;
}

/* ---- Players ---- */
export async function getPlayers(): Promise<Player[]> {
	const session = await getSession();
	const { data, error } = await supabase
		.from('players')
		.select('*')
		.eq('session_id', session.id)
		.order('rank', { ascending: true, nullsFirst: false });
	if (error) throw error;
	return (data ?? []) as Player[];
}

export async function getPlayer(id: string): Promise<Player | undefined> {
	const { data, error } = await supabase
		.from('players')
		.select('*')
		.eq('id', id)
		.maybeSingle();
	if (error) throw error;
	return (data as Player) ?? undefined;
}

export async function getCurrentPlayer(): Promise<Player | undefined> {
	return undefined;
}

export async function getLeaderboard(limit = 5): Promise<Player[]> {
	const session = await getSession();
	const { data, error } = await supabase
		.from('players')
		.select('*')
		.eq('session_id', session.id)
		.not('rank', 'is', null)
		.order('rank', { ascending: true })
		.limit(limit);
	if (error) throw error;
	return (data ?? []) as Player[];
}

export async function getLeaderboardForSession(sessionId: string, limit = 5): Promise<Player[]> {
	const { data, error } = await supabase
		.from('players')
		.select('*')
		.eq('session_id', sessionId)
		.not('rank', 'is', null)
		.order('rank', { ascending: true })
		.limit(limit);
	if (error) throw error;
	return (data ?? []) as Player[];
}

/* ---- Answers & derived distributions ---- */
export async function getAnswers(questionId?: string): Promise<Answer[]> {
	const session = await getSession();
	let query = supabase.from('answers').select('*').eq('session_id', session.id);
	if (questionId) query = query.eq('question_id', questionId);
	const { data, error } = await query;
	if (error) throw error;
	return (data ?? []) as Answer[];
}

export async function getAnsweredCount(questionId: string): Promise<number> {
	const session = await getSession();
	const { count, error } = await supabase
		.from('answers')
		.select('*', { count: 'exact', head: true })
		.eq('session_id', session.id)
		.eq('question_id', questionId);
	if (error) throw error;
	return count ?? 0;
}

export interface ChoiceDistribution {
	choice: Choice;
	letter: string;
	votes: number;
	pct: number;
}

/* Vote distribution for a choice-based question, percentages computed from the
   answers (never stored). Sorted by choice position. */
export async function getDistribution(questionId: string): Promise<ChoiceDistribution[]> {
	const [question, list] = await Promise.all([getQuestion(questionId), getChoices(questionId)]);

	const all = await getAnswers(questionId);
	const choiceAnswers = all.filter((a) => a.choice_id != null);

	const total = choiceAnswers.length;
	return list.map((choice) => {
		const votes = choiceAnswers.filter((a) => a.choice_id === choice.id).length;
		return {
			choice,
			letter: deriveLetter(question?.type ?? 'multiple_choice', choice.position),
			votes,
			pct: total === 0 ? 0 : Math.round((votes / total) * 100)
		};
	});
}

export async function getDistributionForSession(
	questionId: string,
	sessionId: string
): Promise<ChoiceDistribution[]> {
	const [question, list] = await Promise.all([getQuestion(questionId), getChoices(questionId)]);

	const { data: all, error } = await supabase
		.from('answers')
		.select('*')
		.eq('session_id', sessionId)
		.eq('question_id', questionId);
	if (error) throw error;

	const choiceAnswers = (all ?? []).filter((a: Answer) => a.choice_id != null);
	const total = choiceAnswers.length;
	return list.map((choice) => {
		const votes = choiceAnswers.filter((a: Answer) => a.choice_id === choice.id).length;
		return {
			choice,
			letter: deriveLetter(question?.type ?? 'multiple_choice', choice.position),
			votes,
			pct: total === 0 ? 0 : Math.round((votes / total) * 100)
		};
	});
}

export interface RawAnswer {
	player_nickname: string;
	numeric_value: number | null;
	text_value: string | null;
}

/* Returns raw answers with player nicknames for estimation / prediction questions. */
export async function getRawAnswersForSession(
	questionId: string,
	sessionId: string
): Promise<RawAnswer[]> {
	const { data, error } = await supabase
		.from('answers')
		.select('numeric_value, text_value, players(nickname)')
		.eq('session_id', sessionId)
		.eq('question_id', questionId);
	if (error) throw error;
	return (data ?? []).map((row) => ({
		player_nickname: (Array.isArray(row.players) ? row.players[0]?.nickname : (row.players as { nickname: string } | null)?.nickname) ?? '?',
		numeric_value: row.numeric_value,
		text_value: row.text_value
	}));
}

/* ─── Display helpers ────────────────────────────────────────────────────── */

/* A/B/C/D derived from choice position, V/F for true-false. */
export function deriveLetter(type: QuestionType, position: number): string {
	if (type === 'true_false') return position === 0 ? 'V' : 'F';
	return String.fromCharCode(65 + position);
}

/* ─── Quiz CRUD ──────────────────────────────────────────────────────────── */

export async function getQuizzes(): Promise<Quiz[]> {
	const { data, error } = await supabase
		.from('quizzes')
		.select('*')
		.order('created_at', { ascending: false });
	if (error) throw error;
	return (data ?? []) as Quiz[];
}

export async function getQuizById(id: string): Promise<Quiz> {
	const { data, error } = await supabase.from('quizzes').select('*').eq('id', id).single();
	if (error) throw error;
	return data as Quiz;
}

export async function createQuiz(title: string): Promise<Quiz> {
	const { data, error } = await supabase
		.from('quizzes')
		.insert({ title })
		.select()
		.single();
	if (error) throw error;
	return data as Quiz;
}

export async function updateQuiz(
	id: string,
	patch: Partial<Pick<Quiz, 'title' | 'status'>>
): Promise<Quiz> {
	const { data, error } = await supabase
		.from('quizzes')
		.update(patch)
		.eq('id', id)
		.select()
		.single();
	if (error) throw error;
	return data as Quiz;
}

export async function getQuestionsForQuiz(quizId: string): Promise<Question[]> {
	const { data, error } = await supabase
		.from('questions')
		.select('*')
		.eq('quiz_id', quizId)
		.order('position');
	if (error) throw error;
	return (data ?? []) as Question[];
}

export async function deleteQuestion(id: string): Promise<void> {
	const { error } = await supabase.from('questions').delete().eq('id', id);
	if (error) throw error;
}

/* ─── Session CRUD ───────────────────────────────────────────────────────── */

export async function getSessionById(id: string): Promise<Session> {
	const { data, error } = await supabase.from('sessions').select('*').eq('id', id).single();
	if (error) throw error;
	return data as Session;
}

export async function getSessionsForQuiz(quizId: string): Promise<Session[]> {
	const { data, error } = await supabase
		.from('sessions')
		.select('*')
		.eq('quiz_id', quizId)
		.order('started_at', { ascending: false, nullsFirst: true });
	if (error) throw error;
	return (data ?? []) as Session[];
}

export async function createSession(
	quizId: string,
	hostPin: string,
	sessionCode: string
): Promise<Session> {
	const { data, error } = await supabase
		.from('sessions')
		.insert({ quiz_id: quizId, host_pin: hostPin, session_code: sessionCode })
		.select()
		.single();
	if (error) throw error;
	return data as Session;
}

/* ─── Player CRUD ────────────────────────────────────────────────────────── */

export async function getPlayersForSession(sessionId: string): Promise<Player[]> {
	const { data, error } = await supabase
		.from('players')
		.select('*')
		.eq('session_id', sessionId)
		.order('rank', { ascending: true, nullsFirst: false });
	if (error) throw error;
	return (data ?? []) as Player[];
}

export async function deletePlayer(id: string): Promise<void> {
	const { error } = await supabase.from('players').delete().eq('id', id);
	if (error) throw error;
}

export async function deleteSession(id: string): Promise<void> {
	const { error } = await supabase.from('sessions').delete().eq('id', id);
	if (error) throw error;
}

/* ─── Writes ─────────────────────────────────────────────────────────────── */

export async function createPlayer(sessionId: string, nickname: string): Promise<Player> {
	const { data, error } = await supabase
		.from('players')
		.insert({ session_id: sessionId, nickname })
		.select()
		.single();
	if (error) throw error;
	return data as Player;
}

export async function submitAnswer(
	answer: Omit<Answer, 'id' | 'answered_at'>
): Promise<Answer> {
	const { data, error } = await supabase.from('answers').insert(answer).select().single();
	if (error) throw error;
	return data as Answer;
}

export async function updateSession(
	id: string,
	patch: Partial<
		Pick<
			Session,
			| 'status'
			| 'current_question_id'
			| 'question_started_at'
			| 'started_at'
			| 'ended_at'
			| 'host_pin'
			| 'session_code'
		>
	>
): Promise<Session> {
	const { data, error } = await supabase
		.from('sessions')
		.update(patch)
		.eq('id', id)
		.select()
		.single();
	if (error) throw error;
	return data as Session;
}

export async function upsertQuestion(
	question: Omit<Question, 'created_at'>,
	choices: Omit<Choice, 'id'>[]
): Promise<Question> {
	const { data, error } = await supabase
		.from('questions')
		.upsert(question)
		.select()
		.single();
	if (error) throw error;
	// Replace choices atomically: delete old, insert new
	await supabase.from('choices').delete().eq('question_id', question.id);
	if (choices.length > 0) {
		const { error: choiceError } = await supabase
			.from('choices')
			.insert(choices.map((c) => ({ ...c, question_id: question.id })));
		if (choiceError) throw choiceError;
	}
	return data as Question;
}
