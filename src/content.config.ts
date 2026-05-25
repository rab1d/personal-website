import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/blog' }),
  schema: z.object({
    type: z.enum(['note', 'video', 'photo', 'quote', 'build-log', 'link']),
    title: z.string().default(''),
    date: z.date(),
    // video
    videoUrl: z.string().url().optional(),
    caption: z.string().optional(),
    // photo
    images: z.array(z.string()).optional(),
    // quote
    quote: z.string().optional(),
    attribution: z.string().optional(),
    // link
    url: z.string().url().optional(),
    excerpt: z.string().optional(),
    // shared
    tags: z.array(z.string()).optional(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { blog };
