export {
  addToWatchlist,
  removeFromWatchlist,
  toggleWatchlist,
  clearWatchlist,
  watchlistStore,
} from './watchlist.store';

export {
  useWatchlist,
  useIsInWatchlist,
  useWatchlistCount,
} from './watchlist.hooks';

export type { Watchlist } from './watchlist.schema';
