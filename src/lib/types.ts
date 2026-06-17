export type QuestionType =
	| 'multiple_choice'
	| 'true_false'
	| 'estimation'
	| 'who_said_it'
	| 'mystery_photo'
	| 'great_debate'
	| 'audience'
	| 'prediction';

export type SessionStatus = 'waiting' | 'question_active' | 'reveal' | 'leaderboard' | 'finished';

export type QuizStatus = 'draft' | 'ready' | 'archived';

export interface Quiz {
	id: string;
	title: string;
	status: QuizStatus;
	created_at: string;
}

export interface Question {
	id: string;
	quiz_id: string;
	position: number;
	type: QuestionType;
	question_text: string;
	image_url: string | null;
	image_blur: boolean;
	time_limit: number;
	points: number;
	target_number: number | null;
	speaker: string | null;
	created_at: string;
}

export interface Choice {
	id: string;
	question_id: string;
	label: string;
	is_correct: boolean;
	position: number;
}

export interface Session {
	id: string;
	quiz_id: string;
	session_code: string;
	status: SessionStatus;
	current_question_id: string | null;
	question_started_at: string | null;
	host_pin: string;
	started_at: string | null;
	ended_at: string | null;
}

export interface Player {
	id: string;
	session_id: string;
	nickname: string;
	total_score: number;
	rank: number | null;
	joined_at: string;
}

export interface Answer {
	id: string;
	session_id: string;
	question_id: string;
	player_id: string;
	choice_id: string | null;
	numeric_value: number | null;
	text_value: string | null;
	response_time: number;
	score_earned: number;
	answered_at: string;
}
