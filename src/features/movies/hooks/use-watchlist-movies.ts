import { useQueries } from '@tanstack/react-query';

import { getMovie } from '../api';
import { useWatchlist } from '../stores/watchlist';
import { useLocale } from '@/stores/locale/locale.hooks';

export function useWatchlistMovies() {
  const movieIds = useWatchlist();
  const locale = useLocale();

  const queries = useQueries({
    queries: movieIds.map((movieId) => ({
      queryKey: ['movies', 'details', movieId, locale],
      queryFn: ({ signal }) => getMovie(movieId, locale, signal),
      staleTime: 1000 * 60 * 5,
    })),
  });

  return {
    movies: queries
      .map((query) => query.data)
      .filter((movie) => movie !== undefined),

    isLoading: queries.some((query) => query.isPending),

    isError: queries.some((query) => query.isError),
  };
}
