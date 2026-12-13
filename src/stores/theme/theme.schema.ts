import { z } from 'zod';

export const ThemeSchema = z.enum(['light', 'dark', 'system']);

export type Theme = z.infer<typeof ThemeSchema>;

export const ThemeStateSchema = z.object({
  theme: ThemeSchema,
});

export type ThemeState = z.infer<typeof ThemeStateSchema>;
