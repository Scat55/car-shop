import { Header } from '@/widgets/header';
import { MobileNav } from '@/widgets/mobileNav';
import { Outlet } from 'react-router';

export function Layout() {
  return (
    <div className="h-full">
      <div className="px-4 pb-24 lg:px-30 lg:pb-0">
        <Header />
        <Outlet />
      </div>
      <MobileNav />
    </div>
  );
}
