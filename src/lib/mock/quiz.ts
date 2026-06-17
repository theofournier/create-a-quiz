import type { Quiz } from '$lib/types';

/* The single demo quiz — a generic general-knowledge sample so the app is
   playable out of the box. Replace with your own quiz via the admin UI. */
export const quiz: Quiz = {
	id: 'quiz-demo',
	title: 'General Knowledge Quiz — Demo',
	status: 'ready',
	created_at: '2025-01-10T10:00:00.000Z'
};
