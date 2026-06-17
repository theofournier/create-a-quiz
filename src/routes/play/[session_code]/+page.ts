import type { PageLoad } from './$types';
import { getSessionByCode, getQuestionsForQuiz, getChoices, getPlayersForSession, getPlayer } from '$lib/data';
import { redirect } from '@sveltejs/kit';

export const ssr = false;

export const load: PageLoad = async ({ params, url }) => {
	const { session_code } = params;
	const playerId = url.searchParams.get('player');

	if (!playerId) redirect(302, `/play?session_code=${encodeURIComponent(session_code)}`);

	const session = await getSessionByCode(session_code);

	const [questions, players, player] = await Promise.all([
		getQuestionsForQuiz(session.quiz_id),
		getPlayersForSession(session.id),
		getPlayer(playerId)
	]);

	if (!player) redirect(302, `/play?session_code=${encodeURIComponent(session_code)}`);

	const allChoices = (await Promise.all(questions.map((q) => getChoices(q.id)))).flat();

	return { session, questions, allChoices, players, player };
};
