import type { Transition, Variants } from 'motion/react';

// Valores do 07 em segundos. Só opacidade e transform; nada se move sozinho na primeira dobra.
export const duration = {
  fast: 0.15,
  base: 0.24,
  slow: 0.6,
  slat: 0.9, // cada lâmina da capa
  reduced: 0.12,
} as const;

export const easing = {
  standard: [0.2, 0, 0, 1],
  out: [0, 0, 0.2, 1],
  slat: [0.65, 0, 0.35, 1],
  linear: 'linear',
} as const satisfies Record<string, Transition['ease']>;

/** Atraso entre lâminas (60 ms no 07). */
export const SLAT_STAGGER = 0.06;

// Entrada de seção: texto sobe 16 px e aparece, uma vez.
export const revealVariants: Variants = {
  hidden: { opacity: 0, y: 16 },
  shown: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: duration.slow, ease: easing.out, delay: i * 0.08 },
  }),
};

// O objeto aceso entra primeiro, só com opacidade.
export const lightVariants: Variants = {
  hidden: { opacity: 0 },
  shown: (i: number = 0) => ({ opacity: 1, transition: { duration: duration.slow, ease: easing.out, delay: i * 0.1 } }),
};

export const pageVariants: Variants = {
  hidden: { opacity: 0 },
  shown: { opacity: 1, transition: { duration: duration.base, ease: easing.standard } },
  exit: { opacity: 0, transition: { duration: duration.reduced, ease: easing.linear } },
};

export const cascade: Variants = {
  hidden: {},
  shown: { transition: { staggerChildren: 0.07, delayChildren: 0.05 } },
};
export const cascadeItem: Variants = {
  hidden: { opacity: 0, y: 16 },
  shown: { opacity: 1, y: 0, transition: { duration: duration.slow, ease: easing.out } },
};

export const libraryList: Variants = {
  hidden: {},
  shown: { transition: { staggerChildren: 0.06 } },
};
export const libraryItem: Variants = {
  hidden: { opacity: 0, y: 8 },
  shown: { opacity: 1, y: 0, transition: { duration: duration.base, ease: easing.standard } },
};
