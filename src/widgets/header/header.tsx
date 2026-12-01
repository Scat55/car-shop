import { Button } from '@/shared/ui/button';
import { Icon } from '@/shared/ui/Icon';
import { Link, useNavigate } from 'react-router';

export function Header() {
  const navigate = useNavigate();

  return (
    <header className="mt-5 hidden items-center justify-between rounded-full bg-background px-3 py-3 lg:flex lg:py-5">
      <Link className="flex items-center gap-1" to="/catalog">
        <Icon name="header" />
        <span className="text-[16px] leading-6 font-extrabold uppercase">
          Leasing
        </span>
      </Link>
      <div className="flex items-center">
        <div className="mr-6 flex items-center gap-4">
          <Button variant="ghost" size="icon" aria-label="История">
            <Icon name="history" />
          </Button>
          <Button variant="ghost" size="icon" aria-label="Профиль">
            <Icon name="profile" />
          </Button>
        </div>
        <Button onClick={() => navigate('/auth')} variant="light">
          Войти
        </Button>
      </div>
    </header>
  );
}
