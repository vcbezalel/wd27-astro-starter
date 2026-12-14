// CONTENT COLLECTIONS
// ------------------
// This file describes the *shape* of your content (a schema).
// Each collection is a folder of files in src/content/. Astro checks every
// file against its schema, so a missing title or a broken image path is
// caught at build time instead of showing up as a broken page.
//
// Rule of thumb: one collection per kind of content
// (chapters, objects, people, events…), and one layout per collection.

import { defineCollection, reference } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// An exhibition object (artwork, document, recording…).
const objects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/objects' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      maker: z.string().optional(),
      year: z.string().optional(), // a string, so "c. 1920" or "1920–1925" work too
      image: image(),
      imageAlt: z.string(), // required: describe the image for people who can't see it
      credit: z.string().optional(),
    }),
});

// A chapter in the story the site tells. Chapters are read in `order`.
const chapters = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/chapters' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      subtitle: z.string().optional(),
      order: z.number(),
      cover: image(),
      coverAlt: z.string(),
      // Links to entries in the `objects` collection, by file name (without .md)
      objects: z.array(reference('objects')).default([]),
      draft: z.boolean().default(false),
    }),
});

export const collections = { chapters, objects };
