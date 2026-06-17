import type { PageLoad } from './$types';
import { getSessionById, getPlayersForSession, getQuestion, getQuestionsForQuiz } from '$lib/data';

export const load: PageLoad = async ({ params, parent }) => {
	const { quiz } = await parent();
	const [session, players, questions] = await Promise.all([
		getSessionById(params.sessionId),
		getPlayersForSession(params.sessionId),
		getQuestionsForQuiz(quiz.id)
	]);
	const currentQuestion = session.current_question_id
		? await getQuestion(session.current_question_id)
		: undefined;
	return { session, players, currentQuestion, questions };
};
