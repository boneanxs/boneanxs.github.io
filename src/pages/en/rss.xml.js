import { rssFeed } from '../../utils/rss';

export const GET = (context) => rssFeed(context, 'en');
