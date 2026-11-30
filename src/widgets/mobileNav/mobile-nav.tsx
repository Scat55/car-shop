import { Icon } from '@/shared/ui/Icon';
import { NavLink } from 'react-router';

interface MobileMenu {
  name: string;
  path: string;
  iconName: string;
}

const mobileMenu: MobileMenu[] = [
  { name: 'Главная', path: '/catalog', iconName: 'history' },
  { name: 'Профиль', path: '/profile', iconName: 'profile' },
] as const;

export function MobileNav() {
  return (
    <nav className="fixed inset-x-4 bottom-4 z-10 flex rounded-full bg-background shadow-[0_0_24px_rgba(0,0,0,0.18)] lg:hidden">
      <ul className="flex w-full gap-1 p-2">
        {mobileMenu.map((item) => (
          <li key={item.name} className="min-w-0 flex-1">
            <NavLink
              to={item.path}
              className={({ isActive }) =>
                `inline-flex w-full flex-col items-center justify-center rounded-full px-2 ${
                  isActive
                    ? 'bg-light-primary text-primary'
                    : 'text-gray'
                }`
              }
            >
              <Icon name={item.iconName} />
              {item.name}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}
