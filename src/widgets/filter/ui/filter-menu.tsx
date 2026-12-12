import { Button } from '@/shared/ui/button';
import { Input } from '@/shared/ui/input';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';

export function FilterMenu({ onClose, onApply }: { onClose: () => void; onApply: (brand: string) => void }) {
  const { t } = useTranslation();

  const [brand, setBrand] = useState('');
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    onApply(brand.trim());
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
          ×
        </Button>
      </div>
      <form onSubmit={handleSubmit} className="flex min-h-0 flex-1 flex-col gap-6">
        <div className="overflow-y-aut flex-1">
          <div className="flex flex-col gap-2">
            <span className="text-[14px] text-[#0B0B0B]">{t('catalog.brand')}</span>
            <Input placeholder={t('catalog.chooseBrand')} value={brand} onChange={(e) => setBrand(e.target.value)} />
          </div>
        </div>
        <div className="flex gap-3">
          <Button type="button" variant="light" className="flex-1 whitespace-nowrap">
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
