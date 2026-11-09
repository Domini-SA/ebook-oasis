import { NOTICE } from '@/shared/content';

import { cn } from '../cn';

/** Aviso de saúde completo (03), em texto principal: primeira dobra, rodapé e telas pós-compra. */
export function Notice({ className }: { className?: string }) {
  return <p className={cn('border-t border-divider pt-6 text-notice font-medium text-ink', className)}>{NOTICE}</p>;
}
