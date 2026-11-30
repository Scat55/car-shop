import type { ComponentProps } from 'react';

const baseClass =
  'px-4 py-2 rounded-full cursor-pointer transition disabled:cursor-not-allowed focus-visible:outline-2 focus-visible:outline-offset-2';

const variantClass = {
  primary:
    'bg-primary text-light hover:bg-primary-hover disabled:bg-primary-disabled',
  secondary:
    'bg-secondary text-light hover:bg-secondary-hover disabled:bg-secondary-disabled',
  ghost: 'bg-ghost text-dark hover:bg-ghost-hover disabled:bg-ghost-disabled',
} as const;

type ButtonVariant = keyof typeof variantClass;

type ButtonProps = ComponentProps<'button'> & {
  variant?: ButtonVariant;
};

export function Button({
  ref,
  className,
  type = 'button',
  variant = 'primary',
  ...props
}: ButtonProps) {
  return (
    <button
      ref={ref}
      type={type}
      className={`${baseClass} ${variantClass[variant]} ${className ?? ''}`}
      {...props}
    />
  );
}
