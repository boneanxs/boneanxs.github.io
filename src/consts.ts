// Global site settings.
export const SITE_TITLE = "Rexan's blog";
export const SITE_DESCRIPTION = '学习、记录与思考';
export const SITE_LANG = 'zh-CN';
export const GITHUB_URL = 'https://github.com/boneanxs';

// Cloudflare Web Analytics token (dash.cloudflare.com → Analytics & Logs → Web Analytics).
// Leave empty to disable. Only loaded in production builds.
export const CF_ANALYTICS_TOKEN = '95b34976750346578369d132f3273384';

// Giscus comments (https://giscus.app). Leave repoId empty to disable comments.
// 1. Enable Discussions on the repo  2. Install the giscus app  3. Copy the ids from giscus.app
export const GISCUS = {
	repo: 'boneanxs/boneanxs.github.io',
	repoId: '',
	category: 'Announcements',
	categoryId: '',
};
