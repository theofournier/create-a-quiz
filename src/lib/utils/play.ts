import type { Question, Choice, QuestionType } from '$lib/types';
import { deriveLetter } from '$lib/data';

/* Type label map — re-exported for convenience (used by the question header). */
export { TYPE_LABELS } from './labels';

/* ── Screen state machine ─────────────────────────────────────────────── */
export type Screen = 'waiting' | 'question' | 'answered' | 'score' | 'podium' | 'leaderboard';

/* ── Answer payload sent to the API / displayed on the score screens ──── */
export type AnswerState = { choiceId?: string; numericValue?: number; textValue?: string };

/* ── "Resume" cookie: remembers the last player across reloads ─────── */
export type LastPlayer = { playerId: string; sessionCode: string; nickname: string };

export function readLastPlayer(): LastPlayer | null {
	const match = document.cookie.match(/(?:^|; )last_player=([^;]*)/);
	if (!match) return null;
	try {
		return JSON.parse(decodeURIComponent(match[1])) as LastPlayer;
	} catch {
		return null;
	}
}

export function writeLastPlayer(player: LastPlayer) {
	const val = encodeURIComponent(JSON.stringify(player));
	document.cookie = `last_player=${val}; max-age=${60 * 60 * 24 * 7}; path=/`;
}

/* ── Button tones for multiple choice / photo ─────────────────────────────────────── */
export type BtnTone = 'brand' | 'brand-soft' | 'accent' | 'clay';
export const TONES: BtnTone[] = ['brand', 'brand-soft', 'accent', 'clay'];

export const BTN_CLS: Record<BtnTone, string> = {
	brand: 'bg-brand text-white',
	'brand-soft': 'bg-brand-soft text-[#16271a]',
	accent: 'bg-accent text-[#3D2F18]',
	clay: 'bg-[#8FA882] text-[#16271a]'
};

export function letterTone(t: BtnTone): 'brand' | 'accent' {
	return t === 'accent' ? 'brand' : 'accent';
}

/* ── Scoring categories ───────────────────────────────────────────────── */
const SURVEY_TYPES = new Set<QuestionType>(['great_debate', 'audience', 'prediction']);
const CHOICE_SCORED = new Set<QuestionType>([
	'multiple_choice',
	'true_false',
	'who_said_it',
	'mystery_photo'
]);

/* ── Display / formatting helpers ─────────────────────────────────────── */
export function ordinal(n: number): string {
	const s = ['th', 'st', 'nd', 'rd'];
	const v = n % 100;
	return n + (s[(v - 20) % 10] || s[v] || s[0]);
}

/* Upper bound of the estimation slider, derived from the target value. */
export function estimMaxFor(question: Question | undefined): number {
	return question?.target_number ? Math.ceil((question.target_number * 2.1) / 50) * 50 : 600;
}

/* Blur radius (px) for the mystery-photo image, easing out as the timer drops. */
export function photoBlurFor(question: Question | undefined, timer: number): number {
	return question?.type === 'mystery_photo' && question.image_blur && question.time_limit > 0
		? Math.round((timer / question.time_limit) * 18)
		: 0;
}

/* Whether the player's answer is correct — null for unscored survey questions. */
export function answerIsCorrect(
	question: Question | undefined,
	choices: Choice[],
	selected: AnswerState | null,
	lastPoints: number
): boolean | null {
	if (!selected || !question) return null;
	const type = question.type;
	if (SURVEY_TYPES.has(type)) return null;
	if (CHOICE_SCORED.has(type)) {
		if (!selected.choiceId) return false;
		return choices.find((c) => c.id === selected.choiceId)?.is_correct ?? false;
	}
	if (type === 'estimation') return lastPoints > 0;
	return null;
}

/* Human-readable rendering of the player's chosen answer. */
export function answerDisplayText(
	question: Question | undefined,
	choices: Choice[],
	selected: AnswerState | null
): string {
	if (!selected || !question) return '';
	if (selected.textValue !== undefined && selected.textValue !== null) return selected.textValue;
	if (selected.numericValue !== undefined) return `${selected.numericValue} km`;
	if (selected.choiceId) {
		const choice = choices.find((c) => c.id === selected.choiceId);
		if (!choice) return '';
		const type = question.type;
		if (
			type === 'true_false' ||
			type === 'who_said_it' ||
			type === 'great_debate' ||
			type === 'audience'
		)
			return choice.label;
		const letter = deriveLetter(type, choice.position);
		return `${letter} · ${choice.label}`;
	}
	return '';
}
