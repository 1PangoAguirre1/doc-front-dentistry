import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const catalogSchema = z.array(
  z.object({
    id: z.int(),
    name: z.string(),

    control: z.enum(["quantity", "toggle", "select"]).optional(),

    toggleLabel: z.string().optional(),

    options: z.array(
      z.object({
        value: z.string(),
        label: z.string(),
      })
    ).optional(),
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