import { useState } from 'react';

import candleImg from '@/assets/photos/candle-clock-book.jpg';
import candlesImg from '@/assets/photos/candles-dark.jpg';
import { ctaLabel, faq, forYou, PRICE, PRICE_A11Y, pricing } from '@/shared/content';
import { Book, ButtonLink, Eyebrow, FaqItem, NightRuler, Reveal, Section } from '@/shared/design-system';

// Luz acesa / luz apagada: para quem é, centralizado, sem lista numerada.
export function ForYou() {
  return (
    <Section id="for-you" labelledBy="for-you-title" inner="text-center">
      <Reveal as="h2" id="for-you-title" className="display text-h1">
        {forYou.title.map((l) => (
          <span key={l} className="block">
            {l}
          </span>
        ))}
      </Reveal>
      <Reveal light i={1} className="mx-auto mt-12 max-w-[46rem]">
        <img
          src={candlesImg}
          alt={forYou.photoAlt}
          width={1024}
          height={768}
          loading="lazy"
          decoding="async"
          className="aspect-[3/2] w-full object-cover object-[70%_20%] md:aspect-[21/9]"
        />
      </Reveal>
      <Reveal i={1} className="mx-auto mt-12 max-w-[46rem]">
        <h3 className="label text-primary">{forYou.on.label}</h3>
        <ul className="mt-5 flex flex-col gap-3 text-body-l text-ink">
          {forYou.on.items.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
      </Reveal>
      <Reveal i={2} className="mx-auto mt-12 max-w-[46rem]">
        <h3 className="label text-text-soft">{forYou.off.label}</h3>
        <ul className="mt-5 flex flex-col gap-3 text-body-l text-text-soft">
          {forYou.off.items.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
      </Reveal>
    </Section>
  );
}

// O preço ao lado do livro aceso, com o reembolso logo abaixo do CTA.
export function Pricing() {
  return (
    <Section id="price" labelledBy="price-title">
      <div className="grid items-center gap-y-12 lg:grid-cols-2 lg:gap-x-24">
        <Reveal light className="mx-auto w-[58%] max-w-[23rem] lg:w-full">
          <Book />
        </Reveal>
        <div>
          <Reveal>
            <h2 id="price-title" className="label text-ink">
              {pricing.eyebrow}
            </h2>
          </Reveal>
          <Reveal i={1}>
            <p className="mt-4 font-display text-price-l font-light text-ink" aria-label={PRICE_A11Y}>
              {PRICE}
            </p>
            <p className="mt-4 text-body-s text-text-soft">{pricing.meta}</p>
          </Reveal>
          <Reveal as="p" i={2} className="mt-10 max-w-[34rem] text-body-l text-ink">
            {pricing.body}
          </Reveal>
          <Reveal i={3} className="mt-8">
            <ButtonLink href="/checkout" className="w-full sm:w-auto">
              {ctaLabel}
            </ButtonLink>
          </Reveal>
          <Reveal as="p" i={4} className="mt-10 max-w-[34rem] border-t border-divider pt-8 text-body-m text-text-soft">
            {pricing.refund}
          </Reveal>
        </div>
      </div>
    </Section>
  );
}

// FAQ em duas colunas com a régua fechada (as 14 noites). Abrir um não fecha os outros.
export function Faq() {
  const [open, setOpen] = useState<Set<number>>(() => new Set([0]));
  const toggle = (i: number) =>
    setOpen((s) => {
      const next = new Set(s);
      if (next.has(i)) next.delete(i);
      else next.add(i);
      return next;
    });

  return (
    <Section id="faq" labelledBy="faq-title">
      <div className="grid gap-y-10 lg:grid-cols-[minmax(0,25rem)_minmax(0,1fr)] lg:gap-x-24">
        <div>
          <Reveal>
            <Eyebrow>{faq.eyebrow}</Eyebrow>
          </Reveal>
          <Reveal as="h2" i={1} id="faq-title" className="mt-5 display text-h1">
            {faq.title.map((l) => (
              <span key={l} className="block">
                {l}
              </span>
            ))}
          </Reveal>
          <Reveal i={2} className="mt-8">
            <NightRuler done={14} compact />
          </Reveal>
          <Reveal as="p" i={3} className="mt-8 text-body-s text-text-soft">
            {faq.unsure}
          </Reveal>
          <Reveal light i={4} className="mt-10">
            <img
              src={candleImg}
              alt={faq.photoAlt}
              width={1024}
              height={679}
              loading="lazy"
              decoding="async"
              className="aspect-[4/3] w-full object-cover object-[60%_50%]"
            />
          </Reveal>
        </div>
        <Reveal i={1} className="border-t border-divider lg:border-t-0">
          {faq.items.map((it, i) => (
            <FaqItem key={it.q} q={it.q} a={it.a} open={open.has(i)} onToggle={() => toggle(i)} />
          ))}
        </Reveal>
      </div>
    </Section>
  );
}
