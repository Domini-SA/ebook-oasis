import { AnimatePresence, motion } from 'motion/react';
import { useId } from 'react';

import { duration, easing } from '@/shared/motion/tokens';

import { cn } from '../cn';

// Linha de 64 px no mínimo; aberto ganha a superfície elevada e o sinal vira "−". Abre em 240 ms.
export function FaqItem({ q, a, open, onToggle }: { q: string; a: string; open: boolean; onToggle: () => void }) {
  const id = useId();
  return (
    <div
      className={cn(
        'border-b border-divider transition-colors duration-(--motion-duration-base)',
        open && 'bg-surface-raised',
      )}
    >
      <h3>
        <button
          type="button"
          id={`${id}-q`}
          aria-expanded={open}
          aria-controls={`${id}-a`}
          onClick={onToggle}
          className="flex min-h-16 w-full items-center justify-between gap-6 px-5 py-5 text-left text-body-l text-ink md:px-6"
        >
          {q}
          <span aria-hidden className="relative size-3.5 shrink-0">
            <span className="absolute inset-x-0 top-1/2 h-0.5 -translate-y-1/2 bg-primary" />
            <motion.span
              className="absolute inset-y-0 left-[calc(50%-1px)] w-0.5 bg-primary"
              initial={false}
              animate={{ scaleY: open ? 0 : 1 }}
              transition={{ duration: duration.base, ease: easing.standard }}
            />
          </span>
        </button>
      </h3>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={`${id}-a`}
            role="region"
            aria-labelledby={`${id}-q`}
            className="overflow-hidden"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: duration.base, ease: easing.standard }}
          >
            <p className="max-w-[46rem] px-5 pb-6 text-body-m text-text-soft md:px-6">{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
