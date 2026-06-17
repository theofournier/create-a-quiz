import type { LayoutLoad } from './$types';
import { getQuizById, getQuestionsForQuiz, getSessionsForQuiz } from '$lib/data';

export const ssr = false;

export const load: LayoutLoad = async ({ params }) => {
	const [quiz, questions, sessions] = await Promise.all([
		getQuizById(params.id),
		getQuestionsForQuiz(params.id),
		getSessionsForQuiz(params.id)
	]);
	return { quiz, questionCount: questions.length, sessionCount: sessions.length };
};
