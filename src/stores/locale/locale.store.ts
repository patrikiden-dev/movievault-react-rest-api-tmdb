import { createStore } from '@tanstack/react-store';

import { createStorage } from '@/lib/storage';
import { STORAGE_KEYS } from '@/lib/storage/storage-keys';
import i18n from '@/lib/i18n';

import {
  LocaleStateSchema,
  type Locale,
  type LocaleState,
} from './locale.schema';

// ---------- Storage ----------

const storage = createStorage<LocaleState>({
  key: STORAGE_KEYS.locale,
  schema: LocaleStateSchema,
  fallback: {
    locale: 'en-US',
  },
});

// ---------- Initial state ----------

const initialState: LocaleState = storage.get();

// ---------- Store ----------

export const localeStore = createStore<LocaleState>(initialState);

// ---------- Actions ----------

export function setLocale(locale: Locale): void {
  localeStore.setState(() => ({
    locale,
  }));

  storage.set({
    locale,
  });
}

// ---------- Apply locale ----------

export async function applyLocale(locale: Locale): Promise<void> {
  await i18n.changeLanguage(locale);

  if (typeof document !== 'undefined') {
    document.documentElement.lang = locale;
  }
}
