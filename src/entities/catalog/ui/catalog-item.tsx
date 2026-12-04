import { Button } from '@/shared/ui/button';
import type { Car } from '../api';
import { useNavigate } from 'react-router';

type CatalogItemProps = Pick<Car, 'id' | 'name' | 'transmission' | 'price'> & {
  url: string;
};

export function CatalogItem({ id, name, url, transmission, price }: CatalogItemProps) {
  const transmissionLabel = transmission === 'automatic' ? 'Автомат' : 'Механика';
  const perDay = new Intl.NumberFormat('ru-RU').format(price);
  const per14 = new Intl.NumberFormat('ru-RU').format(price * 14);

  const navigate = useNavigate();

  return (
    <article className="flex flex-col">
      <div className="mb-3 flex h-31.5 items-center justify-center overflow-hidden rounded-[20px] bg-ghost">
        <img src={url} alt={name} className="h-full w-full object-contain" />
      </div>
      <h2 className="text-[16px] leading-6 font-bold text-dark">{name}</h2>
      <p className="text-[14px] leading-5.5 text-gray">{transmissionLabel}</p>
      <p className="mt-2 text-[20px] leading-7 font-bold text-primary">{perDay} ₽</p>
      <p className="mb-4 text-[14px] leading-5.5 text-gray">{per14} ₽ за 14 дней</p>
      <Button onClick={() => navigate(`/car/${id}`)} variant="ghost" className="w-full text-[14px]">
        Подробнее
      </Button>
    </article>
  );
}
