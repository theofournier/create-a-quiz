/* POST /api/upload-image
   Uploads an image to Supabase Storage (quiz-images bucket).
   Protected: requires an authenticated admin session. */

import { json, error } from '@sveltejs/kit';
import type { RequestHandler } from './$types';
import { env as publicEnv } from '$env/dynamic/public';
import { env } from '$env/dynamic/private';
import { createClient } from '@supabase/supabase-js';

export const POST: RequestHandler = async ({ request, locals }) => {
	const { session } = await locals.safeGetSession();
	if (!session) error(401, 'Unauthorized');

	const formData = await request.formData();
	const file = formData.get('file') as File | null;
	const questionId = formData.get('question_id') as string | null;

	if (!file || !questionId) error(400, 'file and question_id are required');

	const ext = file.name.split('.').pop()?.toLowerCase() ?? 'jpg';
	const path = `questions/${questionId}.${ext}`;

	const db = createClient(publicEnv.PUBLIC_SUPABASE_URL, env.SUPABASE_SERVICE_ROLE_KEY);
	const { error: uploadError } = await db.storage
		.from('quiz-images')
		.upload(path, file, { upsert: true, contentType: file.type });

	if (uploadError) error(500, uploadError.message);

	const { data } = db.storage.from('quiz-images').getPublicUrl(path);
	return json({ url: data.publicUrl });
};
