import type { ComponentProps } from 'react';

type CheckboxProps = ComponentProps<'input'>;

const baseClass = `h-5 w-5 cursor-pointer appearance-none rounded-md border-2 border-[#EBEBEB] 
focus-visible:outline-2 focus-visible:outline-offset-2 checked:border-primary checked:bg-primary checked:bg-[url('/icons/check.svg')] checked:bg-center 
checked:bg-no-repeat disabled:cursor-not-allowed disabled:opacity-40`;

export function Checkbox({
  ref,
  className,
  children,
  ...props
}: CheckboxProps) {
  return (
    <label className={`flex items-center gap-2 ${className ?? ''}`}>
      <input ref={ref} className={baseClass} {...props} type="checkbox" />
      <span className={`${props.disabled ? 'text-gray' : ''}`}>{children}</span>
    </label>
  );
}
