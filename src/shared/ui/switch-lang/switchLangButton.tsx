import { Button } from '@/shared/ui/button';
import { useTranslation } from 'react-i18next';

const LOCALES = [
  { locale: 'EN', value: 'en' },
  { locale: 'RU', value: 'ru' },
] as const;

export function SwitchLangButton() {
  const { i18n } = useTranslation();
  const currentLanguage = i18n.resolvedLanguage?.split('-')[0];

  return (
    <div className="inline-flex items-center gap-2 rounded-2xl border-2 border-primary bg-light p-2">
      {LOCALES.map((local) => (
        <Button
          variant={currentLanguage === local.value ? 'primary' : 'light'}
          key={local.value}
          aria-pressed={currentLanguage === local.value}
          onClick={() => void i18n.changeLanguage(local.value)}
        >
          {local.locale}
        </Button>
      ))}
    </div>
  );
}
