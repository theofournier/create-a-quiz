import { getContext, setContext } from 'svelte';
import type { Session, Player, Question, Answer } from '$lib/types';
import { supabase } from '$lib/supabaseClient';

class SessionState {
	session = $state<Session | null>(null);
	players = $state<Player[]>([]);
	currentQuestion = $state<Question | null>(null);
	answeredCount = $state(0);

	totalPlayers = $derived(this.players.length);

	setSession(s: Session) {
		this.session = s;
	}
	setPlayers(p: Player[]) {
		this.players = p;
	}
	setCurrentQuestion(q: Question | null) {
		this.currentQuestion = q;
	}
	setAnsweredCount(n: number) {
		this.answeredCount = n;
	}
	setStatus(status: Session['status']) {
		if (this.session) this.session.status = status;
	}

	/**
	 * Subscribes to Supabase Realtime changes for:
	 *   - UPDATE on sessions (filtered by id) → updates this.session
	 *   - INSERT on players (filtered client-side by session_id) → appends to this.players
	 * Returns a cleanup to return from $effect.
	 * No-op in mock mode.
	 */
	subscribeSession(sessionId: string): () => void {
		const ch = supabase
			.channel(`rt-session:${sessionId}`)
			.on(
				'postgres_changes',
				{ event: 'UPDATE', schema: 'public', table: 'sessions', filter: `id=eq.${sessionId}` },
				({ new: row }) => {
					this.session = row as Session;
				}
			)
			.on(
				'postgres_changes',
				{ event: 'INSERT', schema: 'public', table: 'players' },
				({ new: row }) => {
					const p = row as Player;
					if (p.session_id === sessionId && !this.players.some((x) => x.id === p.id)) {
						this.players = [...this.players, p];
					}
				}
			)
			.subscribe();

		return () => {
			supabase.removeChannel(ch);
		};
	}

	/**
	 * Subscribes to INSERTs on answers for the current question.
	 * Resets answeredCount to 0 on each call, then increments for each answer.
	 * Returns a cleanup. No-op in mock mode.
	 */
	subscribeAnswers(sessionId: string, questionId: string): () => void {
		this.answeredCount = 0;

		const ch = supabase
			.channel(`rt-answers:${sessionId}:${questionId}`)
			.on(
				'postgres_changes',
				{ event: 'INSERT', schema: 'public', table: 'answers' },
				({ new: row }) => {
					const a = row as Answer;
					if (a.session_id === sessionId && a.question_id === questionId) {
						this.answeredCount++;
					}
				}
			)
			.subscribe();

		return () => {
			supabase.removeChannel(ch);
		};
	}
}

const KEY = Symbol('session');
export const createSessionState = () => setContext(KEY, new SessionState());
export const getSessionState = () => getContext<SessionState>(KEY);
