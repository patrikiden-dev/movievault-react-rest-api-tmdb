import { z } from 'zod';

export const LocaleSchema = z.enum(['en-US', 'sv-SE']);

export type Locale = z.infer<typeof LocaleSchema>;

export const LocaleStateSchema = z.object({
  locale: LocaleSchema,
});

export type LocaleState = z.infer<typeof LocaleStateSchema>;
/*
import { z } from 'zod';
import type { TFunction } from 'i18next';

export function createLoginSchema(
  t: TFunction<'validation'>,
) {
  return z.object({
    email: z
      .email({ error: t('invalidEmail') }),

    password: z
      .string()
      .min(1, { error: t('passwordRequired') }),
  });
}
 */