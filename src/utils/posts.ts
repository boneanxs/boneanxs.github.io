import { getCollection, type CollectionEntry } from 'astro:content';
import { DEFAULT_LOCALE, LOCALES, localizePath, type Locale } from '../i18n/ui';

export type Post = CollectionEntry<'blog'>;

/** All published posts in every language, newest first. Drafts are visible in `astro dev` only. */
export async function getAllPosts(): Promise<Post[]> {
	const posts = await getCollection('blog', ({ data }) => import.meta.env.DEV || !data.draft);
	return posts.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

// `foo/index.md` → id `foo` (default locale); `foo/index-en.md` → id `foo/index-en`.
const LANG_SUFFIX = new RegExp(`/index-(${LOCALES.join('|')})$`);

/** Language of a post, taken from its file name: `index-en.md` → 'en', otherwise the default. */
export function postLang(post: Post): Locale {
	return (post.id.match(LANG_SUFFIX)?.[1] as Locale | undefined) ?? DEFAULT_LOCALE;
}

/** URL slug shared by all translations: `foo/index-en` → `foo`. */
export function postSlug(post: Post) {
	return post.id.replace(LANG_SUFFIX, '');
}

/** Posts written in `locale` (used to generate that locale's post routes). */
export async function getPostsIn(locale: Locale): Promise<Post[]> {
	return (await getAllPosts()).filter((p) => postLang(p) === locale);
}

/**
 * The post listing for a locale: one entry per article, preferring the version written in
 * `locale` and falling back to another language when no translation exists.
 */
export async function getPosts(locale: Locale = DEFAULT_LOCALE): Promise<Post[]> {
	const bySlug = new Map<string, Post>();
	for (const p of await getAllPosts()) {
		const slug = postSlug(p);
		const existing = bySlug.get(slug);
		if (!existing || (postLang(existing) !== locale && postLang(p) === locale)) bySlug.set(slug, p);
	}
	return [...bySlug.values()].sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

/** A post's URL is decided by its own language: `/posts/foo/` or `/en/posts/foo/`. */
export function postUrl(post: Post) {
	return localizePath(`/posts/${postSlug(post)}/`, postLang(post));
}

/** Other-language versions of a post, keyed by locale. */
export async function getTranslations(post: Post): Promise<Partial<Record<Locale, Post>>> {
	const slug = postSlug(post);
	const result: Partial<Record<Locale, Post>> = {};
	for (const p of await getAllPosts()) {
		if (p.id !== post.id && postSlug(p) === slug) result[postLang(p)] = p;
	}
	return result;
}

export function tagUrl(tag: string, locale: Locale = DEFAULT_LOCALE) {
	return localizePath(`/tags/${encodeURIComponent(tag)}/`, locale);
}

export function allTags(posts: Post[]) {
	const counts = new Map<string, number>();
	for (const p of posts) for (const t of p.data.tags) counts.set(t, (counts.get(t) ?? 0) + 1);
	return [...counts.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0], 'zh'));
}

/** Rough reading time: ~400 CJK chars or ~200 English words per minute. */
export function readingMinutes(post: Post) {
	const body = post.body ?? '';
	const cjk = (body.match(/[一-鿿]/g) ?? []).length;
	const words = (body.replace(/[一-鿿]/g, ' ').match(/[A-Za-z0-9]+/g) ?? []).length;
	return Math.max(1, Math.round(cjk / 400 + words / 200));
}

/** getStaticPaths() for the tag pages of a locale. */
export async function tagStaticPaths(locale: Locale) {
	const tagsByLocale = new Map<Locale, Set<string>>();
	for (const l of LOCALES) tagsByLocale.set(l, new Set(allTags(await getPosts(l)).map(([t]) => t)));
	const posts = await getPosts(locale);
	return allTags(posts).map(([tag]) => ({
		params: { tag },
		props: {
			locale,
			tag,
			posts: posts.filter((p) => p.data.tags.includes(tag)),
			translations: Object.fromEntries(
				LOCALES.filter((l) => tagsByLocale.get(l)!.has(tag)).map((l) => [l, tagUrl(tag, l)]),
			) as Partial<Record<Locale, string>>,
		},
	}));
}
