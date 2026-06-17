/* POST /api/session/next
   Transitions the session to a new status (question_active | leaderboard | finished).
   Sets server-side timestamps so clients cannot forge question_started_at.
   Protected: requires the host_pin_ok cookie. */

import { json, error } from '@sveltejs/kit';
import type { RequestHandler } from './$types';
import { env as publicEnv } from '$env/dynamic/public';
import { env } from '$env/dynamic/private';
import { createClient } from '@supabase/supabase-js';
import type { SessionStatus } from '$lib/types';

function serviceClient() {
	if (!env.SUPABASE_SERVICE_ROLE_KEY) error(500, 'SUPABASE_SERVICE_ROLE_KEY not configured');
	return createClient(publicEnv.PUBLIC_SUPABASE_URL, env.SUPABASE_SERVICE_ROLE_KEY);
}

export const POST: RequestHandler = async ({ request, cookies }) => {
	if (!cookies.get('host_pin_ok')) error(401, 'Unauthorized');

	const body = await request.json() as {
		session_id: string;
		status: SessionStatus;
		current_question_id?: string | null;
	};

	const { session_id, status, current_question_id } = body;
	if (!session_id || !status) error(400, 'session_id and status are required');

	const validTransitions: SessionStatus[] = ['question_active', 'leaderboard', 'finished'];
	if (!validTransitions.includes(status)) {
		error(400, `Invalid status "${status}" — use /api/session/reveal for the reveal transition`);
	}

	if (status === 'question_active' && !current_question_id) {
		error(400, 'current_question_id required for question_active');
	}

	const now = new Date().toISOString();
	const patch: Record<string, unknown> = { status };

	if (status === 'question_active') {
		patch.current_question_id = current_question_id;
		patch.question_started_at = now; // always set server-side
	}
	if (status === 'finished') {
		patch.ended_at = now;
	}

	const db = serviceClient();

	// Set started_at on the very first question_active transition
	if (status === 'question_active') {
		const { data: existing } = await db
			.from('sessions')
			.select('started_at')
			.eq('id', session_id)
			.single();
		if (existing && !existing.started_at) patch.started_at = now;
	}

	const { data, error: dbErr } = await db
		.from('sessions')
		.update(patch)
		.eq('id', session_id)
		.select()
		.single();

	if (dbErr) error(500, dbErr.message);
	return json({ session: data });
};
