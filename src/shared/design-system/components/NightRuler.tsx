import { motion, useReducedMotion } from 'motion/react';

import { ruler } from '@/shared/content';
import { duration, easing, SLAT_STAGGER } from '@/shared/motion/tokens';

import { cn } from '../cn';

/*
 * Night ruler (assinatura): cada noite é uma lâmina. Noites feitas em âmbar, as próximas em cinza.
 * Os números ficam no DOM desde o início; na entrada, só as lâminas âmbar sobem uma vez, 60 ms entre elas.
 * Não registra nada: é a imagem do ritmo (09/biblioteca).
 */
export function NightRuler({
  done,
  current = done,
  compact = false,
  className,
}: {
  done: number;
  current?: number;
  compact?: boolean;
  className?: string;
}) {
  const reduce = useReducedMotion();
  return (
    <div role="img" aria-label={ruler.label(current)} className={cn('w-full', className)}>
      <ol aria-hidden className={cn('grid grid-cols-14', compact ? 'gap-1.5' : 'gap-1.5 md:gap-2')}>
        {Array.from({ length: 14 }, (_, i) => {
          const n = i + 1;
          const lit = n <= done;
          return (
            <li key={n} className="flex flex-col items-center">
              <span className="flex h-6 w-full items-end">
                {lit ? (
                  <motion.span
                    className="block h-6 w-full origin-bottom bg-primary"
                    initial={reduce ? false : { scaleY: 0.16 }}
                    whileInView={{ scaleY: 1 }}
                    viewport={{ once: true, margin: '0px 0px -10% 0px' }}
                    transition={{ duration: duration.slow, ease: easing.slat, delay: i * SLAT_STAGGER }}
                  />
                ) : (
                  <span className="block h-1 w-full bg-divider" />
                )}
              </span>
              <span className={cn('mt-2 night-label', n === current ? 'text-primary' : 'text-text-soft')}>
                {String(n).padStart(2, '0')}
              </span>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
