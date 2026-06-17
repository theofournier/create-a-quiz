import { createServerClient } from '@supabase/ssr';
import { env } from '$env/dynamic/public';
import { redirect, type Handle } from '@sveltejs/kit';

export const handle: Handle = async ({ event, resolve }) => {
	event.locals.supabase = createServerClient(
		env.PUBLIC_SUPABASE_URL,
		env.PUBLIC_SUPABASE_PUBLISHABLE_KEY,
		{
			cookies: {
				getAll: () => event.cookies.getAll(),
				setAll: (cookiesToSet) => {
					cookiesToSet.forEach(({ name, value, options }) => {
						event.cookies.set(name, value, { ...options, path: '/' });
					});
				}
			}
		}
	);

	event.locals.safeGetSession = async () => {
		const {
			data: { session }
		} = await event.locals.supabase.auth.getSession();
		if (!session) return { session: null, user: null };
		const {
			data: { user },
			error
		} = await event.locals.supabase.auth.getUser();
		if (error) return { session: null, user: null };
		return { session, user };
	};

	// Eagerly warm up the session so any token refresh (and its cookie mutations)
	// settles before resolve() — prevents "cookies.set after response" errors.
	await event.locals.supabase.auth.getSession();

	const { pathname } = new URL(event.request.url);

	// Protect /admin/** — only /admin/login is public
	if (pathname.startsWith('/admin') && !pathname.startsWith('/admin/login')) {
		const { session } = await event.locals.safeGetSession();
		if (!session) {
			redirect(303, '/admin/login');
		}
	}

	// Protect /host/[session_code] — redirect to /host if no cookie
	if (event.route.id === '/host/[session_code]') {
		const pinOk = event.cookies.get('host_pin_ok');
		if (!pinOk) {
			redirect(303, `/host?session_code=${encodeURIComponent(event.params.session_code ?? '')}`);
		}
	}

	return resolve(event);
};
