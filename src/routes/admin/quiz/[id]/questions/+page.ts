import type { PageLoad } from './$types';
import { getQuestionsForQuiz, getChoices } from '$lib/data';

export const load: PageLoad = async ({ parent }) => {
	const { quiz } = await parent();
	const questions = await getQuestionsForQuiz(quiz.id);
	const allChoices = (await Promise.all(questions.map((q) => getChoices(q.id)))).flat();
	return { questions, allChoices };
};
