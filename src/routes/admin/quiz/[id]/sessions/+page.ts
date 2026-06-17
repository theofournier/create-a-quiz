import type { PageLoad } from './$types';
import { getSessionsForQuiz } from '$lib/data';

export const load: PageLoad = async ({ parent }) => {
	const { quiz } = await parent();
	const sessions = await getSessionsForQuiz(quiz.id);
	return { sessions };
};
