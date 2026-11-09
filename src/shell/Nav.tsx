import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useEffect, useRef, useState } from 'react';

import { ctaLabel, ctaMeta, nav } from '@/shared/content';
import { ButtonLink, cn, container } from '@/shared/design-system';
import { duration, easing } from '@/shared/motion/tokens';
import { Link, usePathname } from '@/shared/router';

// Desktop: âncoras + "Get the ebook" em contorno. Mobile: botão de menu de 44 px que abre em tela cheia (07).
export function Nav() {
  const path = usePathname();
  const onHome = path === '/';
  // O menu guarda a rota em que abriu: trocar de rota fecha sem efeito extra.
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === path;
  const setOpen = (next: boolean | ((o: boolean) => boolean)) =>
    setOpenOn((cur) => ((typeof next === 'function' ? next(cur === path) : next) ? path : null));
  const toggle = useRef<HTMLButtonElement>(null);
  const reduce = useReducedMotion();
  const href = (h: string) => (onHome ? h : `/${h}`);

  // Menu aberto: trava a rolagem, Esc fecha e o foco volta para o botão.
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const btn = toggle.current;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpenOn(null);
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
      btn?.focus();
    };
  }, [open]);

  const link =
    'relative inline-flex min-h-11 items-center text-body-m text-text-soft transition-colors duration-(--motion-duration-fast) hover:text-ink';

  return (
    <header className="sticky top-0 z-50 bg-bg">
      <div className={cn(container, 'flex min-h-16 items-center justify-between gap-6 py-2 md:min-h-24')}>
        <Link
          href="/"
          className="inline-flex min-h-11 items-center font-display text-[1.25rem] font-semibold text-ink"
          aria-label={`${nav.brand}, home`}
        >
          {nav.brand}
        </Link>

        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex items-center gap-8">
            {nav.links.map((l) => (
              <li key={l.href}>
                <a href={href(l.href)} className={link}>
                  {l.label}
                </a>
              </li>
            ))}
            <li>
              <ButtonLink href="/checkout" variant="secondary" size="sm" className="min-h-14 px-8 text-button">
                {nav.cta}
              </ButtonLink>
            </li>
          </ul>
        </nav>

        <button
          ref={toggle}
          type="button"
          className="relative -mr-2.5 inline-flex size-11 items-center justify-center md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? nav.close : nav.menu}
          onClick={() => setOpen((o) => !o)}
        >
          <span aria-hidden className="relative block h-3 w-5">
            <span
              className={cn(
                'absolute inset-x-0 top-0 h-0.5 bg-ink transition-transform duration-(--motion-duration-base)',
                open && 'translate-y-[5px] rotate-45',
              )}
            />
            <span
              className={cn(
                'absolute inset-x-0 bottom-0 h-0.5 bg-ink transition-transform duration-(--motion-duration-base)',
                open && '-translate-y-[5px] -rotate-45',
              )}
            />
          </span>
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-menu"
            aria-label="Main"
            className="fixed inset-x-0 top-16 bottom-0 z-40 overflow-y-auto bg-surface md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduce ? 0 : duration.base, ease: easing.standard }}
          >
            <div className={cn(container, 'flex min-h-full flex-col pt-6 pb-10')}>
              <ul className="flex flex-col">
                {nav.links.map((l) => (
                  <li key={l.href}>
                    <a
                      href={href(l.href)}
                      onClick={() => setOpen(false)}
                      className="flex min-h-14 items-center font-display text-h3 text-ink"
                    >
                      {l.label}
                    </a>
                  </li>
                ))}
                <li>
                  <Link
                    href={nav.library.href}
                    onClick={() => setOpen(false)}
                    className="flex min-h-14 items-center font-display text-h3 text-ink"
                  >
                    {nav.library.label}
                  </Link>
                </li>
              </ul>
              <ButtonLink href="/checkout" className="mt-8 w-full" onClick={() => setOpen(false)}>
                {ctaLabel}
              </ButtonLink>
              <p className="mt-3 text-body-s text-text-soft">{ctaMeta.join(' ')}</p>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
