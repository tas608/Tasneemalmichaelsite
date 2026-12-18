import { defineCollection, z } from 'astro:content';

const roles = defineCollection({
  type: 'data',
  schema: z.object({
    title: z.string(),
    organization: z.string(),
    description: z.string().optional(),
    startDate: z.string().nullable().optional(),
    endDate: z.string().nullable().optional(),
    isCurrent: z.boolean(),
    featured: z.boolean(),
    order: z.number().optional(),
  }),
});

const education = defineCollection({
  type: 'data',
  schema: z.object({
    degree: z.string(),
    institution: z.string(),
    year: z.number().nullable().optional(),
    inProgress: z.boolean().optional(),
  }),
});

const publications = defineCollection({
  type: 'data',
  schema: z.object({
    title: z.string(),
    source: z.string(),
    description: z.string().optional(),
    date: z.string(),
    url: z.string(),
    category: z.enum(['mention', 'published']),
  }),
});

const socialLinks = defineCollection({
  type: 'data',
  schema: z.object({
    platform: z.enum(['linkedin', 'instagram', 'facebook', 'x', 'bluesky', 'threads', 'tiktok', 'youtube', 'medium', 'substack', 'github', 'website']),
    label: z.string(),
    url: z.string(),
    order: z.number().optional(),
  }),
});

export const collections = { roles, education, publications, socialLinks };
