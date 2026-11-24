import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const catalogSchema = z.array(
  z.object({
    id: z.int(),
    name: z.string(),
  })
);

const catalogs = defineCollection({
  loader: glob({
    pattern: '**/*.json',
    base: './src/content/catalogs',
  }),
  schema: catalogSchema,
});

export const collections = { catalogs };