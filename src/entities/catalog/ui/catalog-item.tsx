import { Button } from '@/shared/ui/button';
import type { Car } from '../api';
import { useNavigate } from 'react-router';
import { useTranslation } from 'react-i18next';

type CatalogItemProps = Pick<Car, 'id' | 'name' | 'transmission' | 'price'> & {
  url: string;
};

export function CatalogItem({ id, name, url, transmission, price }: CatalogItemProps) {
  const { t, i18n } = useTranslation();

  const isRussian = i18n.resolvedLanguage?.startsWith('ru') ?? true;

  const locale = isRussian ? 'ru-RU' : 'en-US';
  const currency = isRussian ? 'RUB' : 'USD';
  const amount = isRussian ? price : price / 83;

  const formatPrice = (value: number) =>
    new Intl.NumberFormat(locale, {
      style: 'currency',
      currency,
      maximumFractionDigits: isRussian ? 0 : 2,
    }).format(value);

  const navigate = useNavigate();

  return (
    <article className="flex flex-col">
      <div className="mb-3 flex h-31.5 items-center justify-center overflow-hidden rounded-[20px] bg-ghost">
        <img src={url} alt={name} className="h-full w-full object-contain" />
      </div>
      <h2 className="text-[16px] leading-6 font-bold text-dark">{name}</h2>
      <p className="text-[14px] leading-5.5 text-gray">{t(`catalog.transmission.${transmission}`)}</p>
      <p className="mt-2 text-[20px] leading-7 font-bold text-primary">{formatPrice(amount)}</p>
      <p className="mb-4 text-[14px] leading-5.5 text-gray">
        {formatPrice(amount * 14)} {t('units.for')} 14 {t('units.days')}
      </p>
      <Button onClick={() => navigate(`/car/${id}`)} variant="ghost" className="w-full text-[14px]">
        {t('catalog.more')}
      </Button>
    </article>
  );
}
