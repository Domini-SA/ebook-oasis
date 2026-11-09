import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useMemo, useState, type ReactNode } from 'react';

import { checkout, PRICE_CENTS, PRODUCT } from '@/shared/content';
import { Book, Button, cn } from '@/shared/design-system';
import { duration, easing } from '@/shared/motion/tokens';
import { Link, useLocation } from '@/shared/router';

import { newOrderRef, saveOrder, startCheckout } from './api';

type State = 'idle' | 'processing' | 'network' | 'declined';

/*
 * Checkout 2thx (06): resumo à esquerda, pagamento à direita. O cartão é digitado na página hospedada,
 * então aqui os estados são: inicial · processando (abrindo a página segura) · erro de rede · recusado
 * (o provedor devolve para /checkout?payment=declined). Sucesso = /thanks?ref=….
 * O botão não aceita clique duplo enquanto processa; recusado e erro de rede dizem que nada foi cobrado.
 */
export function CheckoutPage() {
  const { search } = useLocation();
  const declined = ['declined', 'failed', 'canceled'].includes(search.get('payment') ?? '');
  const [state, setState] = useState<State>(declined ? 'declined' : 'idle');
  const [summaryOpen, setSummaryOpen] = useState(false);
  const ref = useMemo(() => newOrderRef(), []);
  const reduce = useReducedMotion();
  const busy = state === 'processing';

  const pay = async () => {
    if (busy) return;
    setState('processing');
    saveOrder(ref);
    try {
      window.location.href = await startCheckout(ref);
    } catch {
      setState('network');
    }
  };

  const alert = state === 'network' ? checkout.network : state === 'declined' ? checkout.declined : null;

  return (
    <main id="content" className="grid min-h-svh grid-rows-[auto_1fr] md:grid-cols-2 md:grid-rows-1">
      {/* Resumo do pedido */}
      <div className="bg-bg px-5 pt-6 pb-8 md:px-8 md:pt-16 lg:pr-20 lg:pl-[max(3rem,calc(50vw-36rem))]">
        <Link
          href="/"
          className="inline-flex min-h-11 items-center text-body-m text-text-soft underline-offset-4 hover:text-ink hover:underline"
        >
          {checkout.back}
        </Link>

        <button
          type="button"
          className="mt-4 flex min-h-14 w-full items-center justify-between border-y border-divider text-body-m md:hidden"
          aria-expanded={summaryOpen}
          aria-controls="order-summary"
          onClick={() => setSummaryOpen((o) => !o)}
        >
          <span>{checkout.summaryToggle}</span>
          <span className="flex items-center gap-3 font-display text-h3">
            {PRICE_CENTS}
            <span aria-hidden className={cn('text-primary transition-transform', summaryOpen && 'rotate-180')}>
              ▾
            </span>
          </span>
        </button>

        <div id="order-summary" className={cn('mt-6 md:mt-10 md:block', !summaryOpen && 'hidden')}>
          <div className="flex items-center gap-6">
            <Book className="w-[6.5rem] shrink-0" />
            <div>
              <p className="display text-h3 font-normal">{PRODUCT}</p>
              <p className="mt-1 text-body-s text-text-soft">{checkout.itemSub}</p>
            </div>
          </div>
          <dl className="mt-10 max-w-[35rem] text-body-m">
            <Row label={checkout.subtotal}>{PRICE_CENTS}</Row>
            <Row label={checkout.tax}>{checkout.taxValue}</Row>
            <div className="mt-3 flex items-baseline justify-between gap-4 border-t border-divider pt-4">
              <dt className="text-body-l">{checkout.total}</dt>
              <dd className="font-display text-price-s">{PRICE_CENTS}</dd>
            </div>
          </dl>
          <p className="mt-8 max-w-[29rem] text-body-s text-text-soft">{checkout.sold}</p>
        </div>
      </div>

      {/* Pagamento */}
      <div className="bg-surface px-5 pt-8 pb-16 md:px-8 md:pt-24 lg:pr-[max(3rem,calc(50vw-36rem))] lg:pl-16">
        <div className="max-w-[30rem]">
          <h1 className="display text-h2">{checkout.title}</h1>

          <AnimatePresence initial={false}>
            {alert && (
              <motion.div
                role="alert"
                className="overflow-hidden"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: duration.fast, ease: easing.standard }}
              >
                <div className="mt-6 flex gap-3 border border-error p-4">
                  <svg aria-hidden viewBox="0 0 20 20" className="mt-0.5 size-5 shrink-0 text-error" fill="none">
                    <circle cx="10" cy="10" r="8.25" stroke="currentColor" strokeWidth="1.5" />
                    <path d="M10 5.5v5.5M10 13.5v1" stroke="currentColor" strokeWidth="1.75" />
                  </svg>
                  <div>
                    <p className="text-body-m font-semibold text-error">{alert.title}</p>
                    <p className="mt-1 text-body-s text-ink">{alert.body}</p>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <p className="mt-6 text-body-m text-text-soft">{checkout.body}</p>

          <Button
            onClick={pay}
            aria-disabled={busy}
            aria-busy={busy}
            className={cn('mt-8 w-full', busy && 'cursor-progress hover:bg-primary')}
          >
            {busy ? (
              <>
                {!reduce && (
                  <motion.span
                    aria-hidden
                    className="size-4 rounded-full border-2 border-on-primary/25 border-t-on-primary"
                    animate={{ rotate: 360 }}
                    transition={{ repeat: Infinity, duration: 0.9, ease: 'linear' }}
                  />
                )}
                <span role="status">{checkout.processing}</span>
              </>
            ) : state === 'idle' ? (
              checkout.pay
            ) : (
              checkout.retry
            )}
          </Button>

          <p className="mt-5 flex gap-2.5 text-body-s text-text-soft">
            <svg aria-hidden viewBox="0 0 16 16" className="mt-0.5 size-4 shrink-0" fill="none" stroke="currentColor">
              <rect x="3" y="7" width="10" height="7" strokeWidth="1.25" />
              <path d="M5.5 7V5a2.5 2.5 0 0 1 5 0v2" strokeWidth="1.25" />
            </svg>
            {checkout.secure}
          </p>
          <p className="mt-3 text-body-s text-text-soft">
            {checkout.terms[0]}
            <Link href="/terms" className="underline underline-offset-4 hover:text-ink">
              {checkout.terms[1]}
            </Link>
            {checkout.terms[2]}
            <Link href="/refund" className="underline underline-offset-4 hover:text-ink">
              {checkout.terms[3]}
            </Link>
            {checkout.terms[4]}
          </p>
        </div>
      </div>
    </main>
  );
}

function Row({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex items-baseline justify-between gap-4 py-1.5">
      <dt className="text-text-soft">{label}</dt>
      <dd className="tabular-nums">{children}</dd>
    </div>
  );
}
