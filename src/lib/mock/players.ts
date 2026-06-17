import type { Player } from '$lib/types';
import { session } from './session';

/* Session roster — a sample leaderboard of named top players, with
   "You (Camille)" as the current player. The rest of the ~100-player room is
   filled with generic guests so vote distributions and "X / total" counters
   stay internally consistent.
   The percentages in the demo come from the answers (see answers.ts), not from
   a stored field. */

const NAMED: { id: string; nickname: string; total_score: number }[] = [
	{ id: 'p-01', nickname: 'Camille', total_score: 8420 },
	{ id: 'p-02', nickname: 'Lucas', total_score: 8110 },
	{ id: 'p-03', nickname: 'Ines', total_score: 7960 },
	{ id: 'p-04', nickname: 'Bernard', total_score: 7540 },
	{ id: 'p-05', nickname: 'Sophie & Marc', total_score: 7320 },
	{ id: 'p-06', nickname: 'Team Quiz', total_score: 7050 },
	{ id: 'p-07', nickname: 'You (Camille)', total_score: 6890 },
	{ id: 'p-08', nickname: 'Jeanne', total_score: 6610 },
	{ id: 'p-09', nickname: 'Patrick', total_score: 6400 },
	{ id: 'p-10', nickname: 'Lea & Tom', total_score: 6180 },
	{ id: 'p-11', nickname: 'The Champions', total_score: 5990 },
	{ id: 'p-12', nickname: 'Kevin', total_score: 5820 }
];

/* The current player ("me") for the player interface. */
export const CURRENT_PLAYER_ID = 'p-07';

const TOTAL_PLAYERS = 100;
const BASE_JOINED = Date.parse('2025-01-15T20:18:00.000Z');

function buildPlayers(): Player[] {
	const list: Omit<Player, 'rank'>[] = NAMED.map((p, i) => ({
		id: p.id,
		session_id: session.id,
		nickname: p.nickname,
		total_score: p.total_score,
		joined_at: new Date(BASE_JOINED + i * 9000).toISOString()
	}));

	// Generic guests fill the rest of the room, scores trailing the named ones.
	for (let i = NAMED.length; i < TOTAL_PLAYERS; i++) {
		const n = i + 1;
		list.push({
			id: `p-${String(n).padStart(2, '0')}`,
			session_id: session.id,
			nickname: `Guest ${n}`,
			total_score: 5700 - (i - NAMED.length) * 58 - (i % 5) * 7,
			joined_at: new Date(BASE_JOINED + i * 4000).toISOString()
		});
	}

	// Rank by descending score (stable), then materialise rank.
	list.sort((a, b) => b.total_score - a.total_score);
	return list.map((p, i) => ({ ...p, rank: i + 1 }));
}

export const players: Player[] = buildPlayers();
