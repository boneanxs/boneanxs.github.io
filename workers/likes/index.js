const POST_SLUG = /^[\p{L}\p{M}\p{N}_-]+(?:\/[\p{L}\p{M}\p{N}_-]+)*$/u;
const VISITOR_ID = /^[\da-f]{8}-[\da-f]{4}-4[\da-f]{3}-[89ab][\da-f]{3}-[\da-f]{12}$/;

export default {
	async fetch(request, env) {
		const url = new URL(request.url);
		if (url.pathname !== '/likes') return new Response(null, { status: 404 });

		const origin = request.headers.get('Origin');
		if (origin !== env.SITE_ORIGIN) return new Response(null, { status: 403 });

		const headers = {
			'Access-Control-Allow-Origin': origin,
			'Cache-Control': 'no-store',
			Vary: 'Origin',
		};
		const { method } = request;
		if (method === 'OPTIONS') {
			return new Response(null, {
				status: 204,
				headers: {
					...headers,
					'Access-Control-Allow-Methods': 'GET, PUT, DELETE',
					'Access-Control-Max-Age': '600',
				},
			});
		}
		if (method !== 'GET' && method !== 'PUT' && method !== 'DELETE') {
			return new Response(null, { status: 405, headers: { ...headers, Allow: 'GET, PUT, DELETE, OPTIONS' } });
		}

		const post = url.searchParams.get('post') ?? '';
		const visitor = url.searchParams.get('visitor') ?? '';
		if (post.length > 200 || !POST_SLUG.test(post) || !VISITOR_ID.test(visitor)) {
			return new Response(null, { status: 400, headers });
		}

		try {
			const state = env.DB.prepare(`
				SELECT
					(SELECT COUNT(*) FROM likes WHERE post = ?1) AS count,
					EXISTS(SELECT 1 FROM likes WHERE post = ?1 AND visitor = ?2) AS liked
			`).bind(post, visitor);

			let result;
			if (method === 'GET') {
				result = await state.first();
			} else {
				const key = request.headers.get('CF-Connecting-IP') ?? visitor;
				const { success } = await env.LIKE_WRITES.limit({ key });
				if (!success) return new Response(null, { status: 429, headers });

				const sql = method === 'PUT'
					? 'INSERT INTO likes (post, visitor) VALUES (?, ?) ON CONFLICT DO NOTHING'
					: 'DELETE FROM likes WHERE post = ? AND visitor = ?';
				const [, updated] = await env.DB.batch([env.DB.prepare(sql).bind(post, visitor), state]);
				result = updated.results[0];
			}
			return Response.json({ count: result.count, liked: Boolean(result.liked) }, { headers });
		} catch (error) {
			console.error('Likes could not be read or updated', error);
			return new Response(null, { status: 503, headers });
		}
	},
};
