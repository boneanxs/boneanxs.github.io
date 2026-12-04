// Global site settings.
export const SITE_TITLE = "Rexan's blog";
// Site description is localized in src/i18n/ui.ts ('site.description').
export const GITHUB_URL = 'https://github.com/boneanxs';

// Cloudflare Web Analytics token (dash.cloudflare.com → Analytics & Logs → Web Analytics).
// Leave empty to disable. Only loaded in production builds.
export const CF_ANALYTICS_TOKEN = '95b34976750346578369d132f3273384';

// Giscus comments (https://giscus.app). Leave repoId empty to disable comments.
// Public IDs for the repository and its Announcements discussion category.
export const GISCUS = {
	repo: 'boneanxs/boneanxs.github.io',
	repoId: 'MDEwOlJlcG9zaXRvcnkxMjAwNzA2NjQ=',
	category: 'Announcements',
	categoryId: 'DIC_kwDOBygiCM4DMnt_',
};
