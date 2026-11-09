import type { ButtonHTMLAttributes, ReactNode } from 'react';

import { Link } from '@/shared/router';

import { cn } from '../cn';

type Variant = 'primary' | 'secondary';
type Size = 'md' | 'sm';

// Raio 0 (07). Hover/pressed em 150 ms; desabilitado em #959595 sobre #262626, legível mas inativo.
const base =
  'inline-flex items-center justify-center gap-2 text-center font-sans font-bold whitespace-nowrap select-none transition-[background-color,color,border-color] duration-(--motion-duration-fast) ease-(--motion-ease-standard) disabled:pointer-events-none disabled:border-disabled-bg disabled:bg-disabled-bg disabled:text-disabled-text';

const sizes: Record<Size, string> = {
  md: 'min-h-14 px-8 text-button',
  sm: 'min-h-11 px-6 text-button-s',
};

const variants: Record<Variant, string> = {
  primary: 'bg-primary text-on-primary hover:bg-primary-hover active:bg-primary-pressed',
  secondary: 'border border-ink text-ink hover:bg-ink hover:text-bg active:bg-text-soft',
};

type Common = { variant?: Variant; size?: Size; className?: string; children: ReactNode };

export function Button({
  variant = 'primary',
  size = 'md',
  className,
  ...rest
}: Common & ButtonHTMLAttributes<HTMLButtonElement>) {
  return <button type="button" className={cn(base, sizes[size], variants[variant], className)} {...rest} />;
}

export function ButtonLink({
  variant = 'primary',
  size = 'md',
  className,
  href,
  children,
  ...rest
}: Common & {
  href: string;
  id?: string;
  target?: string;
  rel?: string;
  download?: boolean | string;
  'aria-label'?: string;
  onClick?: () => void;
}) {
  return (
    <Link href={href} className={cn(base, sizes[size], variants[variant], className)} {...rest}>
      {children}
    </Link>
  );
}
