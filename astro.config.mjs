// @ts-check
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';
import { satteri } from '@astrojs/markdown-satteri';
import { katexPlugin } from './plugins/satteri-katex.mjs';
import legacyRedirects from './src/redirects.json' with { type: 'json' };

// Old Hexo URLs (/2018/03/14/xxx/) -> new URLs (/posts/xxx/)
const redirects = Object.fromEntries(
	Object.entries(legacyRedirects).map(([from, to]) => [from.replace(/\/$/, ''), to]),
);

export default defineConfig({
	site: 'https://boneanxs.github.io',
	trailingSlash: 'ignore',
	// Chinese is the default language at the site root; English lives under /en/.
	// Keep in sync with LOCALES in src/i18n/ui.ts.
	i18n: {
		defaultLocale: 'zh',
		locales: ['zh', 'en'],
		routing: { prefixDefaultLocale: false },
	},
	integrations: [
		mdx(),
		sitemap({ i18n: { defaultLocale: 'zh', locales: { zh: 'zh-CN', en: 'en' } } }),
	],
	redirects: {
		...redirects,
		'/archives': '/',
		'/categories': '/tags/',
	},
	markdown: {
		processor: satteri({
			features: { math: true },
			mdastPlugins: [katexPlugin],
		}),
		shikiConfig: {
			themes: { light: 'github-light', dark: 'github-dark' },
			wrap: false,
		},
	},
});
