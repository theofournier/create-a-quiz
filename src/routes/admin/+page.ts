import type { PageLoad } from './$types';
import { getQuizzes } from '$lib/data';

export const ssr = false;

export const load: PageLoad = async () => {
	const quizzes = await getQuizzes();
	return { quizzes };
};
