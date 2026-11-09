import type { ReactNode } from 'react';

import { cn } from '../cn';

// 07: 1440 margem 80 · 1024 margem 48 · 768 margem 32 · 390 margem 20. Conteúdo máximo 1280.
export const container = 'mx-auto w-full max-w-[90rem] px-5 md:px-8 lg:px-12 xl:px-20';

export function Section({
  id,
  tone = 'bg',
  labelledBy,
  children,
  className,
  inner,
}: {
  id?: string;
  tone?: 'bg' | 'surface';
  labelledBy?: string;
  children: ReactNode;
  className?: string;
  inner?: string;
}) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={cn(tone === 'surface' ? 'bg-surface' : 'bg-bg', 'py-20 md:py-28 lg:py-32', className)}
    >
      <div className={cn(container, inner)}>{children}</div>
    </section>
  );
}
