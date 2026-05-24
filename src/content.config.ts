import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const blogCollection = defineCollection({
    loader: glob({ base: './src/content/blog', pattern: '**/*.{md,mdx}' }),
    schema: ({ image }) => z.object({
        title: z.string(),
        description: z.string().optional(),
        date: z.coerce.date(),
        updatedDate: z.coerce.date().optional(),
        author: z.string().default('Mominus'),
        tags: z.array(z.string()).default([]),
        draft: z.boolean().default(false),
        pinned: z.boolean().default(false),
        cover: z.union([image(), z.string()]).optional(),
    }),
});

const pagesCollection = defineCollection({
    loader: glob({ base: './src/content/pages', pattern: '**/*.{md,mdx}' }),
    schema: z.object({
        title: z.string(),
        description: z.string().optional(),
    }),
});

const notesCollection = defineCollection({
    loader: glob({ base: './src/content/notes', pattern: '**/*.{md,mdx}' }),
    schema: z.object({
        date: z.coerce.date(),
    }),
});

export const collections = {
    blog: blogCollection,
    pages: pagesCollection,
    notes: notesCollection,
};
