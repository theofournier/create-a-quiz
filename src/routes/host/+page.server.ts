import type { Actions } from './$types';
import { redirect, fail } from '@sveltejs/kit';
import { dev } from '$app/environment';
import { getSessionByCode } from '$lib/data';

export const actions: Actions = {
	default: async ({ request, cookies }) => {
		const formData = await request.formData();
		const sessionCode = String(formData.get('session_code') ?? '').trim().toUpperCase();
		const pin = String(formData.get('pin') ?? '');

		if (!sessionCode) {
			return fail(400, { error: 'Session code required', sessionCode, pin });
		}

		let session;
		try {
			session = await getSessionByCode(sessionCode);
		} catch {
			return fail(400, { error: 'Session code not found or expired.', sessionCode, pin });
		}

		if (!/^\d{4}$/.test(pin)) {
			return fail(400, { error: 'Invalid PIN — 4 digits required.', sessionCode, pin });
		}

		if (pin !== session.host_pin) {
			return fail(400, { error: 'Incorrect PIN.', sessionCode, pin });
		}

		cookies.set('host_pin_ok', '1', {
			httpOnly: true,
			secure: !dev,
			sameSite: 'strict',
			path: '/',
			maxAge: 60 * 60 * 8
		});

		redirect(303, `/host/${session.session_code}`);
	}
};
