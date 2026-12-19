import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: glob({ pattern: '**/[^_]*.{md,mdx}', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    shortTitle: z.string().optional(),
    category: z.enum(['Research', 'Software & systems']).default('Software & systems'),
    order: z.number().default(99),
    status: z.string().optional(),
    image: z.string().optional(),
    description: z.string(),
    tags: z.array(z.string()),
    date: z.string(),
    repoUrl: z.url().optional(),
    publishDate: z.coerce.date(),
    published: z.boolean().default(true),
  }),
});

const notes = defineCollection({
  loader: glob({ pattern: '**/[^_]*.{md,mdx}', base: './src/content/notes' }),
  schema: z.object({
    title: z.string(),
    courseCode: z.string(),
    courseName: z.string(),
    institution: z.string(),
    term: z.string(),
    seoTitle: z.string().optional(),
    seoKeywords: z.array(z.string()).optional(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    description: z.string(),
    tags: z.array(z.string()),
    pdfUrl: z.string().optional(),
    sourceUrl: z.string().optional(),
    published: z.boolean().default(true),
  }),
});

const blog = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/blog' }),
  schema: z.object({ title: z.string(), date: z.coerce.date(), description: z.string().optional() }),
});

export const collections = { projects, notes, blog };
