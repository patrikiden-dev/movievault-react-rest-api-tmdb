import { useQuery } from '@tanstack/react-query';

import { useLocale } from '@/stores/locale/locale.hooks';

import { getPopularMovies } from '../api';

export function usePopularMovies() {
  const locale = useLocale();

  return useQuery({
    queryKey: ['movies', 'popular', locale],
    queryFn: ({ signal }) => getPopularMovies(locale, signal),
  });
}
