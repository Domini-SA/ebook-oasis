import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useEffect, useState } from 'react';

import { stickyBar } from '@/shared/content';
import { duration, easing } from '@/shared/motion/tokens';
import { Link } from '@/shared/router';

/*
 * Barra fixa do mobile (06): aparece quando o CTA do herói sai da tela e some quando o bloco de preço
 * (ou o rodapé, com o aviso de saúde) está visível. Entra com translateY 100% → 0 em 240 ms.
 */
export function StickyBuyBar() {
  const [show, setShow] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    const visible = new Map<Element, boolean>();
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => visible.set(e.target, e.isIntersecting));
      setShow(![...visible.values()].some(Boolean));
    });
    ['#hero-cta', '#price', 'footer'].forEach((sel) =>
      document.querySelectorAll(sel).forEach((el) => {
        visible.set(el, true);
        io.observe(el);
      }),
    );
    return () => io.disconnect();
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed inset-x-0 bottom-0 z-40 md:hidden"
          initial={reduce ? false : { y: '100%' }}
          animate={{ y: 0 }}
          exit={reduce ? { opacity: 0, transition: { duration: 0 } } : { y: '100%' }}
          transition={{ duration: duration.base, ease: easing.out }}
        >
          <Link
            href="/checkout"
            className="flex min-h-[4.5rem] items-center justify-between gap-4 bg-primary px-5 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] text-on-primary transition-colors duration-(--motion-duration-fast) hover:bg-primary-hover active:bg-primary-pressed"
          >
            <span>
              <span className="block text-body-l font-bold">{stickyBar.cta}</span>
              <span className="block text-body-s">{stickyBar.meta}</span>
            </span>
            <svg aria-hidden viewBox="0 0 24 24" className="size-6 shrink-0" fill="none" stroke="currentColor">
              <path d="M4 12h15M13 6l6 6-6 6" strokeWidth="2" />
            </svg>
          </Link>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
