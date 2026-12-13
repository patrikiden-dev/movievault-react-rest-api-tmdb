import { z } from 'zod';

export const WatchlistSchema = z.object({
  movieIds: z.array(z.number().int().positive()).default([]),
});

export type Watchlist = z.infer<typeof WatchlistSchema>;
