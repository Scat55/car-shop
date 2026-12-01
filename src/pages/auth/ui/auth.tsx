import { Icon } from '@/shared/ui/Icon';
import type { ReactNode } from 'react';

// eslint-disable-next-line react-refresh/only-export-components
function AuthMain({ children }: { children: ReactNode }) {
  return (
    <main className="flex min-h-dvh flex-col justify-center px-4">
      {children}
    </main>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
function AuthHeader({
  children,
  onBack,
}: {
  children: ReactNode;
  onBack: () => void;
}) {
  return (
    <header className="relative flex items-center justify-center">
      <button
        type="button"
        className="absolute left-0 cursor-pointer"
        aria-label="Назад"
        onClick={onBack}
      >
        <Icon name="back-arrow" />
      </button>
      {children}
    </header>
  );
}

export const Auth = Object.assign(AuthMain, {
  Header: AuthHeader,
});
