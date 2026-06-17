import type { QuestionType } from '$lib/types';

/* Human-readable labels for each question type. */
export const TYPE_LABELS: Record<QuestionType, string> = {
	multiple_choice: 'Multiple choice',
	true_false: 'True / False',
	estimation: 'Estimation',
	who_said_it: 'Who said it?',
	mystery_photo: 'Mystery photo',
	great_debate: 'Great debate',
	audience: 'Audience',
	prediction: 'Prediction'
};
