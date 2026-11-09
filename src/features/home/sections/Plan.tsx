import { cubicBezier, motion, useMotionValue, useReducedMotion, useScroll, useTransform } from 'motion/react';
import type { MotionValue } from 'motion/react';
import { useRef } from 'react';

import { plan } from '@/shared/content';
import { Eyebrow, NightRuler, Reveal, Section } from '@/shared/design-system';
import { easing } from '@/shared/motion/tokens';

/*
 * O plano como uma janela de 14 lâminas: a persiana repete o gesto da capa.
 * Ao rolar, as lâminas afinam uma a uma (scaleY, origem no topo); com "reduzir movimento", fica o estado final.
 */
const SLATS = 14;
const ease = cubicBezier(...easing.slat);
const finalScale = (i: number) => 0.9 - 0.78 * Math.pow(i / (SLATS - 1), 1.1);

// Luz de cima para baixo: âmbar claro → brasa → sombra, só com tokens.
function slatColor(i: number) {
  const t = i / (SLATS - 1);
  if (t < 0.5) {
    const p = Math.round((1 - t / 0.5) * 100);
    return `color-mix(in oklab, var(--color-cover-light) ${p}%, var(--color-primary))`;
  }
  const p = Math.round((1 - (t - 0.5) / 0.5) * 100);
  return `color-mix(in oklab, var(--color-primary-hover) ${p}%, var(--color-spine-dark))`;
}

function Slat({ i, progress }: { i: number; progress?: MotionValue<number> }) {
  const start = 0.18 + i * 0.018;
  const fallback = useMotionValue(0);
  const scale = useTransform(progress ?? fallback, [start, start + 0.3], [0.92, finalScale(i)], { ease });
  return (
    <div className="flex-1">
      <motion.div
        className="h-full w-full origin-top"
        style={{ scaleY: progress ? scale : finalScale(i), background: slatColor(i) }}
      />
    </div>
  );
}

function Blind({ className }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  return (
    <div ref={ref} aria-hidden className={className}>
      <div className="flex h-[21rem] flex-col md:h-[30rem]">
        {Array.from({ length: SLATS }, (_, i) => (
          <Slat key={i} i={i} progress={reduce ? undefined : scrollYProgress} />
        ))}
      </div>
      <div className="mt-2 h-px bg-spine" />
    </div>
  );
}

export function Plan() {
  return (
    <Section id="plan" labelledBy="plan-title">
      <div className="grid gap-y-10 lg:grid-cols-2 lg:gap-x-24">
        <div className="lg:col-start-2 lg:row-start-1 lg:pt-6">
          <Reveal>
            <Eyebrow>{plan.eyebrow}</Eyebrow>
          </Reveal>
          <Reveal as="h2" i={1} id="plan-title" className="mt-5 display text-h1">
            {plan.title.map((l) => (
              <span key={l} className="block">
                {l}
              </span>
            ))}
          </Reveal>
          <Reveal as="p" i={2} className="mt-6 max-w-[34rem] text-body-l text-text-soft">
            {plan.body}
          </Reveal>
        </div>
        <Reveal light className="lg:col-start-1 lg:row-span-2 lg:row-start-1">
          <Blind />
        </Reveal>
        <Reveal i={3} className="lg:col-start-2 lg:row-start-2">
          <dl className="grid grid-cols-[6.5rem_minmax(0,1fr)] gap-x-4 gap-y-5 md:grid-cols-[7.5rem_minmax(0,1fr)]">
            {plan.nights.map((n) => (
              <div key={n.n} className="contents">
                <dt className="pt-1 label text-primary">{n.n}</dt>
                <dd className="text-body-l text-ink">{n.step}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>

      <div className="mt-12 grid items-end gap-x-24 gap-y-10 lg:mt-14 lg:grid-cols-2">
        <Reveal className="hidden items-end gap-6 lg:flex">
          <span className="font-display text-night-number font-thin text-primary">{plan.count}</span>
          <span className="pb-3 text-body-l text-text-soft">{plan.countLabel}</span>
        </Reveal>
        <Reveal i={1}>
          <NightRuler done={7} />
        </Reveal>
      </div>
    </Section>
  );
}
