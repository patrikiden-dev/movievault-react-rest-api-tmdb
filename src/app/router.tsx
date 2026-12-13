import { createBrowserRouter } from 'react-router';
import HomePage from '@/routes';
import RootLayout from '@/components/layout/root-layout';
import { WatchlistPage } from '@/features/movies';

export const router = createBrowserRouter([
  {
    element: <RootLayout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'watchlist', element: <WatchlistPage /> },
    ],
  },
]);
