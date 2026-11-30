import { Header } from '@/widgets/header';
import { Outlet } from 'react-router';

export function Layout() {
  return (
    <div className="px-5">
      <Header />
      <Outlet />
    </div>
  );
}
