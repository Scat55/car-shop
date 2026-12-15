import {
  clearFilters,
  emptyFilters,
  setFilters,
  selectBrands,
  selectFilters,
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
      className="fixed inset-y-0 right-0 z-30 flex w-full max-w-md flex-col rounded-2xl bg-light p-6 lg:m-3"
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
        <div className="overflow-y-aut flex-1">
          <div className="flex flex-col gap-2">
            <Select
              multiple
              label="Марка"
              placeholder={t('catalog.chooseBrand')}
              options={brands.map((item) => ({ value: item, label: item.charAt(0).toUpperCase() + item.slice(1) }))}
              value={draft.brand}
              onChange={(brand) => setDraft({ ...draft, brand })}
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
