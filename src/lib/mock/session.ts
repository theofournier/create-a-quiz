import type { Session } from '$lib/types';
import { quiz } from './quiz';

/* One live-ish demo session, manually steppable in Phase 1.
   host_pin & session_code are hard-coded for the demo. */
export const session: Session = {
	id: 's-demo',
	quiz_id: quiz.id,
	session_code: 'QUIZ2025',
	status: 'question_active',
	current_question_id: 'q-mcq',
	question_started_at: '2025-01-15T20:30:00.000Z',
	host_pin: '4827',
	started_at: '2025-01-15T20:25:00.000Z',
	ended_at: null
};
