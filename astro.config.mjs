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
	integrations: [mdx(), sitemap()],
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
