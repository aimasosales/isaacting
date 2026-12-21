import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: glob({ pattern: '*/index.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    // Leave out when the real date isn't known; the site then shows "Ongoing".
    date: z.coerce.date().optional(),
    status: z.enum(['live', 'in-progress', 'completed', 'archived']).default('live'),
    // Drafts show in local preview only and never reach the public site.
    draft: z.boolean().default(false),
    role: z.string().optional(),
    client: z.string().optional(),
    liveUrl: z.string().url().optional(),
    cover: z.string().optional(),
    // A recorded walkthrough of the live site, kept in the repo so the proof survives if the link dies.
    recording: z.string().optional(),
    tools: z.array(z.string()).default([]),
    process: z
      .array(z.object({ step: z.string(), tool: z.string().optional(), note: z.string().optional(), media: z.string().optional() }))
      .default([]),
    inspiration: z
      .array(
        z.object({
          name: z.string(),
          url: z.string().url().optional(),
          note: z.string().optional(),
          media: z.string().optional(),
          // Screenshots/recordings of other companies' sites stay private unless set true.
          showMediaPublicly: z.boolean().default(false),
        }),
      )
      .default([]),
    links: z
      .array(z.object({ label: z.string(), url: z.string().url(), kind: z.enum(['substack', 'doc', 'miro', 'github', 'video', 'other']).default('other') }))
      .default([]),
    outcomes: z.array(z.string()).default([]),
  }),
});

// One JSON file per work document: metadata only, never contents.
const library = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/content/library' }),
  schema: z.object({
    title: z.string(),
    type: z.string().default('Google Doc'),
    created: z.string().optional(),
    words: z.number().default(0),
    characters: z.number().default(0),
    sizeKB: z.number().default(0),
    headings: z.array(z.string()).default([]),
    show: z.boolean().default(false),
  }),
});

// One JSON file per headline number. Only aggregates, never names or contacts.
const proof = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/content/proof' }),
  schema: z.object({ number: z.string(), label: z.string(), when: z.string().optional(), show: z.boolean().default(false) }),
});

export const collections = { projects, library, proof };
