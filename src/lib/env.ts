import { z } from 'zod';

const EnvironmentSchema = z.object({
  VITE_TMDB_READ_TOKEN: z.string().trim().optional(),
});

const result = EnvironmentSchema.safeParse(import.meta.env);

if (!result.success) {
  throw new Error(`Invalid application configuration: ${z.prettifyError(result.error)}`);
}

export const env = result.data;
