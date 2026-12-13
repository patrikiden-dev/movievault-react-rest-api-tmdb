import { type ZodType } from 'zod';

interface CreateStorageOptions<T> {
  key: string;
  schema: ZodType<T>;
  fallback: T;
}
export function createStorage<T>({
                                   key,
                                   schema,
                                   fallback,
                                 }: CreateStorageOptions<T>) {

  function get(): T {
    try {
      if (typeof window === 'undefined') {
        return fallback;
      }

      const raw = window.localStorage.getItem(key);

      if (raw === null) {
        return fallback;
      }

      const parsed: unknown = JSON.parse(raw);
      const result = schema.safeParse(parsed);

      if (!result.success) {
        window.localStorage.removeItem(key);
        return fallback;
      }

      return result.data;
    } catch {
      return fallback;
    }
  }

  function set(value: T): boolean {
    try {
      if (typeof window === 'undefined') {
        return false;
      }

      const validated = schema.safeParse(value);

      if (!validated.success) {
        return false;
      }

      window.localStorage.setItem(key, JSON.stringify(validated.data));

      return true;
    } catch {
      return false;
    }
  }

  function remove(): void {
    try {
      if (typeof window !== 'undefined') {
        window.localStorage.removeItem(key);
      }
    } catch {
      // Storage may be unavailable.
    }
  }

  return {
    get,
    set,
    remove,
  };
}
