import type { PageLoad } from './$types';

export const ssr = false;

export const load: PageLoad = async ({ url }) => {
	return { initialCode: url.searchParams.get('session_code') ?? '' };
};
