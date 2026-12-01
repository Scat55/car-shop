import type { ChangeEvent, ComponentProps } from 'react';

type InputProps = ComponentProps<'input'> & {
  mask?: (value: string) => string;
  invalid?: boolean;
};

const baseClass = `w-85 rounded-full border-2 border-[#B7B7B7] px-4 py-2 text-dark placeholder:text-[#B7B7B7] 
  focus:border-primary disabled:cursor-not-allowed disabled:border-gray disabled:text-gray 
  aria-invalid:border-red-500 invalid:border-red-500`;

export function Input({
  ref,
  className,
  mask,
  onChange,
  invalid,
  value,
  type = 'text',
  ...props
}: InputProps) {
  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    if (mask) {
      event.target.value = mask(event.target.value);
    }
    onChange?.(event);
  }

  return (
    <input
      ref={ref}
      className={`${baseClass} ${className ?? ''}`}
      value={typeof value === 'string' && mask ? mask(value) : value}
      onChange={handleChange}
      {...props}
      aria-invalid={invalid}
      type={type}
    />
  );
}
