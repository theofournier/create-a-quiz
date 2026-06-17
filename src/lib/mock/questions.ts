import type { Question, Choice } from '$lib/types';
import { quiz } from './quiz';

/* 8 demo questions, one per question type — a generic general-knowledge quiz
   so the app is playable out of the box. Swap it for your own via the admin UI. */

const CREATED = '2025-01-10T10:05:00.000Z';

export const questions: Question[] = [
	{
		id: 'q-mcq',
		quiz_id: quiz.id,
		position: 1,
		type: 'multiple_choice',
		question_text: 'In what year did the first man walk on the Moon?',
		image_url: null,
		image_blur: false,
		time_limit: 20,
		points: 1000,
		target_number: null,
		speaker: null,
		created_at: CREATED
	},
	{
		id: 'q-tf',
		quiz_id: quiz.id,
		position: 2,
		type: 'true_false',
		question_text: 'The Great Wall of China is visible to the naked eye from space.',
		image_url: null,
		image_blur: false,
		time_limit: 10,
		points: 1000,
		target_number: null,
		speaker: null,
		created_at: CREATED
	},
	{
		id: 'q-estim',
		quiz_id: quiz.id,
		position: 3,
		type: 'estimation',
		question_text: 'How tall is the Eiffel Tower, in meters (antennas included)?',
		image_url: null,
		image_blur: false,
		time_limit: 30,
		points: 1000,
		target_number: 330,
		speaker: null,
		created_at: CREATED
	},
	{
		id: 'q-who',
		quiz_id: quiz.id,
		position: 4,
		type: 'who_said_it',
		question_text: '“Imagination is more important than knowledge.”',
		image_url: null,
		image_blur: false,
		time_limit: 20,
		points: 1000,
		target_number: null,
		speaker: 'albert einstein',
		created_at: CREATED
	},
	{
		id: 'q-photo',
		quiz_id: quiz.id,
		position: 5,
		type: 'mystery_photo',
		question_text: 'Which monument is hidden behind this blur?',
		image_url: null,
		image_blur: true,
		time_limit: 30,
		points: 1000,
		target_number: null,
		speaker: null,
		created_at: CREATED
	},
	{
		id: 'q-debate',
		quiz_id: quiz.id,
		position: 6,
		type: 'great_debate',
		question_text: 'Pineapple on pizza: for or against?',
		image_url: null,
		image_blur: false,
		time_limit: 20,
		points: 0,
		target_number: null,
		speaker: null,
		created_at: CREATED
	},
	{
		id: 'q-audience',
		quiz_id: quiz.id,
		position: 7,
		type: 'audience',
		question_text: 'What is your favorite time of day?',
		image_url: null,
		image_blur: false,
		time_limit: 20,
		points: 0,
		target_number: null,
		speaker: null,
		created_at: CREATED
	},
	{
		id: 'q-predict',
		quiz_id: quiz.id,
		position: 8,
		type: 'prediction',
		question_text: 'In your opinion, what score will the big winner of this quiz get?',
		image_url: null,
		image_blur: false,
		time_limit: 60,
		points: 0,
		target_number: null,
		speaker: null,
		created_at: CREATED
	}
];

/* Choices, flat list (FK question_id). Position drives the derived A/B/C/D
   letter at display time. Estimation & prediction have no choices. */
export const choices: Choice[] = [
	// q-mcq
	{ id: 'c-mcq-a', question_id: 'q-mcq', label: '1965', is_correct: false, position: 0 },
	{ id: 'c-mcq-b', question_id: 'q-mcq', label: '1969', is_correct: true, position: 1 },
	{ id: 'c-mcq-c', question_id: 'q-mcq', label: '1972', is_correct: false, position: 2 },
	{ id: 'c-mcq-d', question_id: 'q-mcq', label: '1958', is_correct: false, position: 3 },
	// q-tf
	{ id: 'c-tf-t', question_id: 'q-tf', label: 'True', is_correct: false, position: 0 },
	{ id: 'c-tf-f', question_id: 'q-tf', label: 'False', is_correct: true, position: 1 },
	// q-who (who said it → 2 choices, the speaker is whichever label is correct)
	{ id: 'c-who-a', question_id: 'q-who', label: 'Albert Einstein', is_correct: true, position: 0 },
	{ id: 'c-who-b', question_id: 'q-who', label: 'Isaac Newton', is_correct: false, position: 1 },
	// q-photo
	{ id: 'c-photo-a', question_id: 'q-photo', label: 'Eiffel Tower', is_correct: true, position: 0 },
	{ id: 'c-photo-b', question_id: 'q-photo', label: 'Big Ben', is_correct: false, position: 1 },
	{ id: 'c-photo-c', question_id: 'q-photo', label: 'Colosseum', is_correct: false, position: 2 },
	{ id: 'c-photo-d', question_id: 'q-photo', label: 'Statue of Liberty', is_correct: false, position: 3 },
	// q-debate (poll, no correct answer)
	{ id: 'c-debate-for', question_id: 'q-debate', label: 'For, obviously', is_correct: false, position: 0 },
	{ id: 'c-debate-against', question_id: 'q-debate', label: 'Against, never', is_correct: false, position: 1 },
	// q-audience (poll)
	{ id: 'c-aud-a', question_id: 'q-audience', label: 'Morning', is_correct: false, position: 0 },
	{ id: 'c-aud-b', question_id: 'q-audience', label: 'Afternoon', is_correct: false, position: 1 },
	{ id: 'c-aud-c', question_id: 'q-audience', label: 'Evening', is_correct: false, position: 2 }
];
