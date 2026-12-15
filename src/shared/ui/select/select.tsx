import { useRef, useState } from 'react';
import { Icon } from '@/shared/ui/Icon';

type Option = { value: string; label: string };

type SelectProps = {
  className?: string;
  label?: string;
  placeholder?: string;
  options: Option[];
} & (
  | { multiple?: false; value?: string; onChange: (value: string) => void }
  | { multiple: true; value?: string[]; onChange: (value: string[]) => void }
);

export function Select({ className, label, placeholder, value, multiple, options, onChange }: SelectProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);

  const selected = options.filter((option) => isSelected(option.value));

  function clear(optionValue: string) {
    if (multiple) {
      onChange((value ?? []).filter((item) => item !== optionValue));
      return;
    }
    onChange('');
  }

  function choose(optionValue: string) {
    if (multiple) {
      const currentValues = value ?? [];
      const next = currentValues.includes(optionValue)
        ? currentValues.filter((item) => item !== optionValue)
        : [...currentValues, optionValue];
      onChange(next);
      triggerRef.current?.focus();
      setOpen(false);
      return;
    }

    onChange(optionValue);
    triggerRef.current?.focus();
    setOpen(false);
  }

  function isSelected(optionValue: string) {
    if (multiple) return (value ?? []).includes(optionValue);
    return optionValue === value;
  }

  const text =
    options
      .filter((option) => isSelected(option.value))
      .map((option) => option.label)
      .join(', ') || placeholder;

  return (
    <div ref={rootRef} className={`relative ${className ?? ''}`}>
      {label && <span className="mb-1 block text-sm text-dark">{label}</span>}
      <div className="flex w-full items-center rounded-full bg-ghost px-4 py-3">
        <button
          ref={triggerRef}
          type="button"
          aria-expanded={open}
          aria-haspopup="listbox"
          onClick={() => setOpen((v) => !v)}
          className="flex min-w-0 flex-1 cursor-pointer items-center justify-between text-dark"
        >
          <span>{text}</span>
          {(!value || multiple) && (
            <Icon name="back-arrow" className={`text-[#b7b7b7] transition-all ${open ? 'rotate-90' : 'rotate-270'}`} />
          )}
        </button>
        {!multiple && value && (
          <Icon name="close" className="cursor-pointer text-[#b7b7b7]" onClick={() => clear('')} />
        )}
      </div>
      <div
        className={`grid transition-[grid-template-rows] duration-200 ${open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}
      >
        <ul role="listbox" aria-hidden={!open} className="overflow-hidden">
          <div className="mt-2 rounded-2xl bg-light p-2">
            {options.map((option) => (
              <li key={option.value}>
                <button
                  type="button"
                  role="option"
                  aria-selected={isSelected(option.value)}
                  className={`flex w-full cursor-pointer items-center justify-between rounded-xl px-4 py-3 text-left hover:bg-ghost ${isSelected(option.value) ? 'bg-ghost' : ''}`}
                  onClick={() => choose(option.value)}
                >
                  <span>{option.label}</span>
                </button>
              </li>
            ))}
          </div>
        </ul>
      </div>

      {multiple && (
        <div className="mt-2 flex flex-wrap gap-3">
          {selected.map((option) => (
            <button
              key={option.value}
              type="button"
              className="inline-flex cursor-pointer items-center gap-1 text-sm text-gray underline"
              aria-label={`Убрать ${option.label}`}
              onClick={() => clear(option.value)}
            >
              <span>{option.label}</span>
              <Icon name="close" className="size-2" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
