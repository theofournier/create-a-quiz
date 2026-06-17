import type { PageLoad } from './$types';
import { quiz } from '$lib/mock/quiz';
import { questions, choices } from '$lib/mock/questions';
import { players, CURRENT_PLAYER_ID } from '$lib/mock/players';
import { session } from '$lib/mock/session';
import { answers } from '$lib/mock/answers';
import { deriveLetter } from '$lib/data';

export const load: PageLoad = () => {
	const QUESTION_ID = 'q-mcq';

	const leaderboard = [...players].slice(0, 5);

	const me = players.find((p) => p.id === CURRENT_PLAYER_ID);

	const answered = answers.filter((a) => a.question_id === QUESTION_ID).length;

	const qChoices = choices
		.filter((c) => c.question_id === QUESTION_ID)
		.sort((a, b) => a.position - b.position);
	const qAnswers = answers.filter((a) => a.question_id === QUESTION_ID && a.choice_id != null);
	const total = qAnswers.length;
	const question = questions.find((q) => q.id === QUESTION_ID);
	const distribution = qChoices.map((choice) => {
		const votes = qAnswers.filter((a) => a.choice_id === choice.id).length;
		return {
			choice,
			letter: deriveLetter(question?.type ?? 'multiple_choice', choice.position),
			votes,
			pct: total === 0 ? 0 : Math.round((votes / total) * 100)
		};
	});

	return {
		quiz,
		questions: [...questions].sort((a, b) => a.position - b.position),
		session,
		leaderboard,
		distribution,
		me,
		answered
	};
};
