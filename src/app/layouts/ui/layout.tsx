import { Footer } from '@/widgets/footer';
import { Header } from '@/widgets/header';
import { MobileNav } from '@/widgets/mobileNav';
import { Outlet } from 'react-router';

export function Layout() {
  return (
    <div className="h-full">
      <div className="flex min-h-dvh flex-col px-4 pb-24 lg:px-30 lg:pb-0">
        <Header />
        <div className="flex-1">
          <Outlet />
        </div>
        <Footer />
      </div>
      <MobileNav />
    </div>
  );
}
