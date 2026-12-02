import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const blog = defineCollection({
	// Each post is either `slug.md` or `slug/index.md` (with images next to it).
	loader: glob({ base: './src/content/blog', pattern: '**/*.{md,mdx}' }),
	schema: ({ image }) =>
		z.object({
			title: z.string(),
			description: z.string().default(''),
			pubDate: z.coerce.date(),
			updatedDate: z.coerce.date().optional(),
			category: z.string().optional(),
			tags: z.array(z.string()).default([]),
			heroImage: z.optional(image()),
			draft: z.boolean().default(false),
			// Show in the home page "推荐阅读" sidebar.
			featured: z.boolean().default(false),
		}),
});

export const collections = { blog };
