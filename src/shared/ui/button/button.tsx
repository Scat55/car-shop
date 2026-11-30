import type { ComponentProps } from 'react';

const baseClass =
  'rounded-full cursor-pointer transition disabled:cursor-not-allowed focus-visible:outline-2 focus-visible:outline-offset-2';

const variantClass = {
  primary:
    'bg-primary text-light hover:bg-primary-hover disabled:bg-primary-disabled',
  secondary:
    'bg-secondary text-light hover:bg-secondary-hover disabled:bg-secondary-disabled',
  ghost: 'bg-ghost text-dark hover:bg-ghost-hover disabled:bg-ghost-disabled',
  light: 'bg-light-primary text-primary hover:bg-light-primary-hover',
  transparent: 'bg-transparent',
} as const;

const sizeClass = {
  md: 'px-4 py-2',
  icon: 'size-8 p-0 inline-flex items-center justify-center',
} as const;

type ButtonVariant = keyof typeof variantClass;
type ButtonSize = keyof typeof sizeClass;

type ButtonProps = ComponentProps<'button'> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
};

export function Button({
  ref,
  className,
  type = 'button',
  size = 'md',
  variant = 'primary',
  ...props
}: ButtonProps) {
  return (
    <button
      ref={ref}
      type={type}

      className={`${baseClass} ${variantClass[variant]} ${sizeClass[size]} ${className ?? ''}`}
      {...props}
    />
  );
}
