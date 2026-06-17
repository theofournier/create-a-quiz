import type { PageLoad } from './$types';
import { getQuestion, getChoices } from '$lib/data';
import type { Question, Choice } from '$lib/types';
import { error } from '@sveltejs/kit';

export const load: PageLoad = async ({ params, parent }) => {
	const { quiz, questionCount } = await parent();

	if (params.questionId === 'new') {
		const id = crypto.randomUUID();
		const question: Question = {
			id,
			quiz_id: quiz.id,
			position: questionCount + 1,
			type: 'multiple_choice',
			question_text: '',
			image_url: null,
			image_blur: false,
			time_limit: 20,
			points: 1000,
			target_number: null,
			speaker: null,
			created_at: new Date().toISOString()
		};
		const choices: Choice[] = [0, 1, 2, 3].map((i) => ({
			id: crypto.randomUUID(),
			question_id: id,
			label: '',
			is_correct: false,
			position: i
		}));
		return { question, choices, isNew: true };
	}

	const [question, choices] = await Promise.all([
		getQuestion(params.questionId),
		getChoices(params.questionId)
	]);

	if (!question) throw error(404, 'Question not found');

	return { question, choices, isNew: false };
};
