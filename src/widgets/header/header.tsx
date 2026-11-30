import { Button } from '@/shared/ui/button';
import { Icon } from '@/shared/ui/Icon';

export function Header() {
  return (
    <header className="mt-5 flex items-center justify-between rounded-full bg-background px-3 py-3 lg:py-5">
      <div className="flex items-center gap-1">
        <Icon name="header" />
        <span className="text-[16px] leading-6 font-extrabold uppercase">
          Leasing
        </span>
      </div>
      <div className="flex items-center">
        <div className="mr-6 flex items-center gap-4">
          <Button variant="ghost" size="icon" aria-label="История">
            <Icon name="history" />
          </Button>
          <Button variant="ghost" size="icon">
            <Icon name="profile" />
          </Button>
        </div>
        <Button variant="light">Войти</Button>
      </div>
    </header>
  );
}
