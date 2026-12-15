import { Button } from '@/shared/ui/button';
import { Icon } from '@/shared/ui/Icon';
import { CatalogList } from '@/widgets/catalog/';
import { InputSearch, FilterMenu } from '@/widgets/filter';
import { startTransition, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ViewTransition } from 'react';
import { useAppSelector } from '@/shared/store';
import { selectFilters } from '@/entities/catalog/model/catalog.slice';

export function CatalogPage() {
  const { t } = useTranslation();
  const [brand, setBrand] = useState('');
  const filters = useAppSelector(selectFilters);
  const [inputValue, setInputValue] = useState('');
  const [showFilterMenu, setShowFilterMenu] = useState(false);
  const closeFilters = () => {
    startTransition(() => setShowFilterMenu(false));
  };

  return (
    <div>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          setBrand(inputValue.trim());
        }}
        className="flex w-full items-center gap-4"
      >
        <InputSearch
          value={brand}
          onChange={(value) => {
            setInputValue(value);
            if (!value.trim()) setBrand('');
          }}
          placeholder={t('catalog.brand')}
        />
        <Button
          disabled={!inputValue}
          onClick={() => setBrand(inputValue)}
          className="shrink-0 text-[14px] whitespace-nowrap"
        >
          {t('catalog.showCars')}
        </Button>
        <Button
          size="icon"
          variant="light"
          className="shrink-0"
          onClick={() => startTransition(() => setShowFilterMenu(true))}
        >
          <Icon name="filter-button" />
        </Button>
      </form>
      <CatalogList filters={filters} />
      {showFilterMenu && (
        <ViewTransition enter="auto" exit="auto">
          <button
            type="button"
            aria-label="Закрыть фильтры"
            className="fixed inset-0 z-20 bg-black/40"
            onClick={closeFilters}
          />
        </ViewTransition>
      )}
      {showFilterMenu && (
        <ViewTransition enter="filter-enter" exit="filter-exit">
          <FilterMenu onClose={closeFilters} />
        </ViewTransition>
      )}
    </div>
  );
}
