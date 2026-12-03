import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { SITE_TITLE } from '../consts';
import { HTML_LANG, useTranslations, type Locale } from '../i18n/ui';
import { getPosts, postUrl } from './posts';

export async function rssFeed(context: APIContext, locale: Locale) {
	const posts = await getPosts(locale);
	const t = useTranslations(locale);
	return rss({
		title: SITE_TITLE,
		description: t('site.description'),
		site: context.site!,
		customData: `<language>${HTML_LANG[locale].toLowerCase()}</language>`,
		items: posts.map((post) => ({
			title: post.data.title,
			description: post.data.description,
			pubDate: post.data.pubDate,
			categories: post.data.tags,
			link: postUrl(post),
		})),
	});
}
