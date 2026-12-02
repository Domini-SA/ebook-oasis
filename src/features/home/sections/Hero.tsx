import { useReducedMotion, useScroll } from 'motion/react';
import { useRef } from 'react';

import lampImg from '@/assets/photos/lamp-bedside.jpg';
import { ctaLabel, ctaMeta, hero } from '@/shared/content';
import { Book, ButtonLink, cn, container, Notice } from '@/shared/design-system';

/*
 * Herói: o título (LCP, texto HTML) e o ebook como único objeto aceso. Nada se move sozinho aqui:
 * as 14 lâminas da capa só fecham com a rolagem. Com "reduzir movimento", a capa fica parada na noite 1.
 * No mobile o CTA fica na primeira tela (regra do projeto) e a barra fixa assume quando ele sai.
 */
export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });

  return (
    <section ref={ref} id="top" aria-labelledby="hero-title" className="bg-bg">
      <div
        className={cn(
          container,
          'grid items-center gap-x-12 gap-y-6 pt-2 md:grid-cols-[minmax(0,1fr)_minmax(0,0.8fr)] md:pt-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,28rem)] xl:gap-x-24',
        )}
      >
        <div className="order-first mx-auto w-[46%] max-w-[28rem] md:order-last md:w-full">
          <Book progress={reduce ? undefined : scrollYProgress} label={hero.coverAlt} />
        </div>
        <div>
          <h1 id="hero-title" className="display text-display-xl text-ink">
            {hero.title.map((line) => (
              <span key={line} className="lg:block">
                {line}{' '}
              </span>
            ))}
          </h1>
          <p className="mt-4 max-w-[33rem] text-body-l text-text-soft md:mt-7">
            <span className="hidden md:inline">{hero.body}</span>
            <span className="md:hidden">{hero.bodyShort}</span>
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-6 md:mt-8">
            <ButtonLink id="hero-cta" href="/checkout" className="w-full sm:w-auto">
              {ctaLabel}
            </ButtonLink>
            <p className="text-body-s text-text-soft">
              {ctaMeta[0]} <br className="hidden sm:inline" />
              {ctaMeta[1]}
            </p>
          </div>
        </div>
      </div>
      <div className={container}>
        <Notice className="mt-8 md:mt-12" />
        <img
          src={lampImg}
          alt={hero.photoAlt}
          width={1024}
          height={683}
          loading="eager"
          decoding="async"
          fetchPriority="high"
          className="mt-10 aspect-[4/3] w-full object-cover object-[72%_60%] md:mt-14 md:aspect-[16/9]"
        />
      </div>
    </section>
  );
}
