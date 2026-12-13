import { useSelector } from '@tanstack/react-store';

import { watchlistStore } from './watchlist.store';

export function useWatchlist() {
  return useSelector(watchlistStore, (state) => state.movieIds);
}

export function useIsInWatchlist(movieId: number) {
  return useSelector(watchlistStore, (state) =>
    state.movieIds.includes(movieId)
  );
}

export function useWatchlistCount() {
  return useSelector(watchlistStore, (state) => state.movieIds.length);
}
