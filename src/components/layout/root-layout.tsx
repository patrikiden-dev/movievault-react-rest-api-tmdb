import { Outlet } from 'react-router';
import { Navbar } from '@/components/layout/navbar.tsx';

export default function RootLayout() {
  return (
    <>
      <Navbar />
      <Outlet />
    </>
  );
}
