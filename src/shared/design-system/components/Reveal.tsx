import { motion } from 'motion/react';
import type { ReactNode } from 'react';

import { lightVariants, revealVariants } from '@/shared/motion/tokens';

const tags = { div: motion.div, p: motion.p, h2: motion.h2, h3: motion.h3, li: motion.li, ul: motion.ul } as const;

/**
 * Entrada de seção, uma vez. `light` = o objeto aceso (só opacidade); sem ele, o texto sobe 16 px.
 * `i` escalona irmãos em 80 ms.
 */
export function Reveal({
  as = 'div',
  i = 0,
  light = false,
  className,
  id,
  children,
}: {
  as?: keyof typeof tags;
  i?: number;
  light?: boolean;
  className?: string;
  id?: string;
  children: ReactNode;
}) {
  const Tag = tags[as];
  return (
    <Tag
      id={id}
      className={className}
      variants={light ? lightVariants : revealVariants}
      custom={i}
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, margin: '0px 0px -10% 0px' }}
    >
      {children}
    </Tag>
  );
}
