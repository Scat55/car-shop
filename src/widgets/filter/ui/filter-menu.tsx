import {
  clearFilters,
  emptyFilters,
  setFilters,
  selectBrands,
  selectFilters,
  selectBodyType,
} from '@/entities/catalog/model/catalog.slice';
import { useAppDispatch, useAppSelector } from '@/shared/store';
import { Button } from '@/shared/ui/button';
import { Icon } from '@/shared/ui/Icon';
import { Select } from '@/shared/ui/select';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';

export function FilterMenu({ onClose }: { onClose: () => void }) {
  const { t } = useTranslation();
  const dispatch = useAppDispatch();
  const brands = useAppSelector(selectBrands);
  const bodyType = useAppSelector(selectBodyType);
  const applied = useAppSelector(selectFilters);
  const [draft, setDraft] = useState(applied);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    dispatch(setFilters(draft));
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="filters-title"
      className="fixed inset-x-0 bottom-0 z-30 flex max-h-[90vh] w-full flex-col overflow-hidden rounded-t-2xl bg-light p-6 lg:inset-y-0 lg:right-0 lg:left-auto lg:m-3 lg:max-h-none lg:max-w-md lg:overflow-visible lg:rounded-2xl"
    >
      <div className="mb-6 flex items-center justify-between">
        <h2 id="filters-title" className="text-[20px] font-bold">
          {t('catalog.filters')}
        </h2>
        <Button onClick={onClose} type="button" size="icon" variant="transparent" aria-label="Закрыть">
          <Icon name="close" className="size-2" />
        </Button>
      </div>
      <form onSubmit={handleSubmit} className="flex min-h-0 flex-1 flex-col gap-6">
        <div className="min-h-0 flex-1 overflow-y-auto">
          <div className="flex flex-col gap-2">
            <Select
              multiple
              label="Марка"
              placeholder={t('catalog.chooseBrand')}
              options={brands.map((item) => ({ value: item, label: item.charAt(0).toUpperCase() + item.slice(1) }))}
              value={draft.brand}
              onChange={(brand) => setDraft({ ...draft, brand })}
            />
            <Select
              multiple
              label="Тип кузова"
              placeholder="Тип кузова"
              options={bodyType.map((item) => ({
                value: item,
                label: item.charAt(0).toUpperCase() + item.slice(1),
              }))}
              value={draft.bodyType}
              onChange={(bodyType) => setDraft({ ...draft, bodyType })}
            />
          </div>
        </div>
        <div className="flex gap-3">
          <Button
            type="button"
            variant="light"
            className="flex-1 whitespace-nowrap"
            onClick={() => {
              setDraft(emptyFilters);
              dispatch(clearFilters());
            }}
          >
            {t('catalog.resetFilters')}
          </Button>
          <Button type="submit" className="flex-1">
            {t('catalog.search')}
          </Button>
        </div>
      </form>
    </div>
  );
}
