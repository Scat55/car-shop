import { clearUser, selectUser } from '@/entities/user';
import { useAppDispatch, useAppSelector } from '@/shared/store';
import { Button } from '@/shared/ui/button';
import { Icon } from '@/shared/ui/Icon';

import { useTranslation } from 'react-i18next';
import { Link, useNavigate } from 'react-router';

export function Header() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const user = useAppSelector(selectUser);

  const logout = async () => {
    dispatch(clearUser());
  };

  return (
    <header className="mt-5 flex items-center justify-between rounded-full bg-background px-3 py-3 lg:py-5">
      <Link className="flex items-center gap-1" to="/catalog">
        <Icon name="header" />
        <span className="text-[16px] leading-6 font-extrabold uppercase">{t('brand')}</span>
      </Link>
      <div className="flex items-center">
        <div className="mr-6 flex items-center gap-4">
          <Button variant="ghost" size="icon" aria-label="История">
            <Icon name="history" />
          </Button>
          {user && (
            <span className="hidden lg:inline-flex">
              <Button variant="ghost" size="icon" aria-label="Профиль">
                <Icon name="profile" />
              </Button>
            </span>
          )}
        </div>
        <Button variant="light" onClick={user ? () => logout() : () => navigate('/auth')}>
          {user ? t('auth.logout') : t('auth.login')}
        </Button>
      </div>
    </header>
  );
}
