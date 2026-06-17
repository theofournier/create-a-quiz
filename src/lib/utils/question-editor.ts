import type { Question, Choice, QuestionType } from '$lib/types';

export const ALL_TYPES: QuestionType[] = [
	'multiple_choice',
	'true_false',
	'estimation',
	'who_said_it',
	'mystery_photo',
	'great_debate',
	'audience',
	'prediction'
];

/* Button palette for the live player preview. */
export const PREVIEW_TONES = [
	{ bg: 'var(--brand)', text: 'white' },
	{ bg: 'var(--brand-soft)', text: '#16271a' },
	{ bg: 'var(--accent)', text: '#3D2F18' },
	{ bg: '#8FA882', text: '#16271a' }
];

/* Builds the question + default choices when switching to a new type:
   seeds the right number of choices and any type-specific fields. */
export function questionForType(
	q: Question,
	type: QuestionType
): { question: Question; choices: Choice[] } {
	const isSurvey = type === 'great_debate' || type === 'audience' || type === 'prediction';
	let question: Question = { ...q, type, points: isSurvey ? 0 : q.points || 1000 };
	const mk = (label: string, is_correct: boolean, position: number): Choice => ({
		id: crypto.randomUUID(),
		question_id: q.id,
		label,
		is_correct,
		position
	});

	let choices: Choice[] = [];
	switch (type) {
		case 'multiple_choice':
		case 'mystery_photo':
			choices = [0, 1, 2, 3].map((i) => mk('', false, i));
			break;
		case 'true_false':
			choices = [mk('True', false, 0), mk('False', true, 1)];
			break;
		case 'estimation':
			if (!question.target_number) question = { ...question, target_number: 100 };
			break;
		case 'who_said_it':
			choices = [mk('Person A', false, 0), mk('Person B', true, 1)];
			break;
		case 'great_debate':
		case 'audience':
			choices = [mk('', false, 0), mk('', false, 1)];
			break;
		case 'prediction':
			break;
	}
	return { question, choices };
}
