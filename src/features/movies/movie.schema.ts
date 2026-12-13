import { z } from 'zod';

export const MovieSchema = z.object({
  id: z.number().int().positive(),
  title: z.string().transform((value) => value.normalize('NFC')),
  overview: z.string().transform((value) => value.normalize('NFC')),
  poster_path: z.string().nullable().transform((value) => value?.normalize('NFC') ?? null),
  release_date: z.string(),
  vote_average: z.number(),
});

export const MovieListSchema = z.object({
  page: z.number().int().positive(),
  results: z.array(MovieSchema),
  total_pages: z.number().int().nonnegative(),
  total_results: z.number().int().nonnegative(),
});

export type Movie = z.infer<typeof MovieSchema>;
