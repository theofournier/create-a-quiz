import type { PageLoad } from './$types';
import {
	getSessionByCode,
	getQuizById,
	getQuestionsForQuiz,
	getChoices,
	getPlayersForSession,
	getLeaderboardForSession,
	getDistributionForSession
} from '$lib/data';

export const ssr = false;

export const load: PageLoad = async ({ params }) => {
	const { session_code } = params;
	const session = await getSessionByCode(session_code);

	const [quiz, questions, players, leaderboard] = await Promise.all([
		getQuizById(session.quiz_id),
		getQuestionsForQuiz(session.quiz_id),
		getPlayersForSession(session.id),
		getLeaderboardForSession(session.id, 5)
	]);

	const allChoices = (await Promise.all(questions.map((q) => getChoices(q.id)))).flat();

	const distributions = Object.fromEntries(
		await Promise.all(
			questions.map(async (q) => [q.id, await getDistributionForSession(q.id, session.id)])
		)
	);

	return { quiz, session, questions, allChoices, players, leaderboard, distributions };
};
