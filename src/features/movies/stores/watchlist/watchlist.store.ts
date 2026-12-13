import { createStore } from '@tanstack/react-store';

import { createStorage } from '@/lib/storage';
import { STORAGE_KEYS } from '@/lib/storage/storage-keys';

import { WatchlistSchema, type Watchlist } from './watchlist.schema';

// --------------------------------------------------
// Storage
// --------------------------------------------------

const storage = createStorage({
  key: STORAGE_KEYS.watchlist,
  schema: WatchlistSchema,
  fallback: { movieIds: [] },
});

// --------------------------------------------------
// Initial state
// --------------------------------------------------

const initialState = storage.get();

export const watchlistStore = createStore<Watchlist>(initialState);

// --------------------------------------------------
// Internal helper
// --------------------------------------------------

function updateWatchlist(nextState: Watchlist): void {
  // Update TanStack Store.
  watchlistStore.setState(() => nextState);

  // Persist the updated state.
  storage.set(nextState);
}

// --------------------------------------------------
// Add movie
// --------------------------------------------------

export function addToWatchlist(movieId: number): void {
  if (!Number.isSafeInteger(movieId) || movieId <= 0) {
    return;
  }

  const currentState = watchlistStore.state;

  // Prevent duplicates.
  if (currentState.movieIds.includes(movieId)) {
    return;
  }

  const nextState: Watchlist = {
    movieIds: [...currentState.movieIds, movieId],
  };

  updateWatchlist(nextState);
}

// --------------------------------------------------
// Remove movie
// --------------------------------------------------

export function removeFromWatchlist(movieId: number): void {
  const currentState = watchlistStore.state;

  const nextState: Watchlist = {
    movieIds: currentState.movieIds.filter((id) => id !== movieId),
  };

  updateWatchlist(nextState);
}

// --------------------------------------------------
// Toggle movie
// --------------------------------------------------

export function toggleWatchlist(movieId: number): void {
  const isSaved = watchlistStore.state.movieIds.includes(movieId);

  if (isSaved) {
    removeFromWatchlist(movieId);
  } else {
    addToWatchlist(movieId);
  }
}

// --------------------------------------------------
// Clear watchlist
// --------------------------------------------------

export function clearWatchlist(): void {
  const nextState: Watchlist = {
    movieIds: [],
  };

  updateWatchlist(nextState);
}

// --------------------------------------------------
// Cross-tab synchronization
// --------------------------------------------------

if (typeof window !== 'undefined') {
  window.addEventListener('storage', (event) => {
    // Only react to changes in our watchlist.
    if (event.key !== STORAGE_KEYS.watchlist) {
      return;
    }

    // Another tab removed the storage entry.
    if (event.newValue === null) {
      watchlistStore.setState(() => ({
        movieIds: [],
      }));

      return;
    }

    try {
      // Parse external data as unknown.
      const parsed: unknown = JSON.parse(event.newValue);

      // Validate the data with Zod.
      const result = WatchlistSchema.safeParse(parsed);

      if (!result.success) {
        return;
      }

      // Synchronize this tab's store.
      watchlistStore.setState(() => result.data);
    } catch {
      // Ignore malformed JSON from another tab.
    }
  });
}
