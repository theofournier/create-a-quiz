import type { PageLoad } from './$types';
import {
	getSessionByCode,
	getQuizById,
	getQuestionsForQuiz,
	getChoices,
	getLeaderboardForSession,
	getPlayersForSession,
	getDistributionForSession
} from '$lib/data';

export const ssr = false;

export const load: PageLoad = async ({ params }) => {
	const { session_code } = params;
	const session = await getSessionByCode(session_code);

	const [quiz, questions, leaderboard, players] = await Promise.all([
		getQuizById(session.quiz_id),
		getQuestionsForQuiz(session.quiz_id),
		getLeaderboardForSession(session.id, 5),
		getPlayersForSession(session.id)
	]);

	const allChoices = (await Promise.all(questions.map((q) => getChoices(q.id)))).flat();

	const distributions = Object.fromEntries(
		await Promise.all(
			questions.map(async (q) => [q.id, await getDistributionForSession(q.id, session.id)])
		)
	);

	return { quiz, session, questions, allChoices, leaderboard, players, distributions };
};
