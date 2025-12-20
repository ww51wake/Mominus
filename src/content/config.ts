import { z, defineCollection } from 'astro:content';

const blogCollection = defineCollection({
    type: 'content',
    schema: ({ image }) => z.object({
        title: z.string(),
        description: z.string().optional(),
        date: z.date(),
        updatedDate: z.date().optional(),
        author: z.string().default('Mominus'),
        tags: z.array(z.string()).default([]),
        draft: z.boolean().default(false),
        pinned: z.boolean().default(false), // 置顶文章
        cover: image().optional(),
    }),
});

const pagesCollection = defineCollection({
    type: 'content',
    schema: z.object({
        title: z.string(),
        description: z.string().optional(),
    }),
});

const notesCollection = defineCollection({
    type: 'content',
    schema: z.object({
        date: z.date(),
    }),
});

export const collections = {
    'blog': blogCollection,
    'pages': pagesCollection,
    'notes': notesCollection,
};
