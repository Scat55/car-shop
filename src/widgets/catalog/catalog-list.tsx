import { catalogApi } from '@/entities/catalog';
import { CatalogItem } from '@/entities/catalog/';
import { Button } from '@/shared/ui/button';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';

function mediaUrl(path: string) {
  if (path.startsWith('http')) return path;
  return `https://juniorsbootcamp.ru/api/v1${path}`;
}

const PAGE_LIMIT = 8;

export function CatalogList({ brand }: { brand: string }) {
  const [page, setPage] = useState(1);
  const { data, isFetching } = catalogApi.useGetCarsQuery({ limit: PAGE_LIMIT, page, ...(brand ? { brand } : {}) });
  const { t } = useTranslation();
  const showMoreCars = () => {
    setPage((page) => page + 1);
  };

  const canShowMore = data != null && data.meta.page < data.meta.totalPages;

  return (
    <div className="mt-10">
      <ul className="grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
        {data?.cars.length ? (
          data?.cars.map((item) => {
            const cover = item.media.find((m) => m.isCover) ?? item.media[0];
            if (!cover) return null;
            return (
              <li key={item.id}>
                <CatalogItem
                  id={item.id}
                  name={item.name}
                  transmission={item.transmission}
                  price={item.price}
                  url={mediaUrl(cover.url)}
                />
              </li>
            );
          })
        ) : (
          <p>Ничего не найдено</p>
        )}
      </ul>
      <div className="mt-10 flex items-center justify-center">
        {canShowMore && (
          <Button disabled={isFetching} onClick={showMoreCars} className="px-10 text-[14px]" variant="ghost">
            {t('catalog.showMore')}
          </Button>
        )}
      </div>
    </div>
  );
}
