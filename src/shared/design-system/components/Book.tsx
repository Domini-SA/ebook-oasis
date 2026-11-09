import { cubicBezier, motion, useMotionValue, useTransform, type MotionValue } from 'motion/react';
import { useId } from 'react';

import { PRODUCT } from '@/shared/content';
import { easing } from '@/shared/motion/tokens';

import { cn } from '../cn';

/*
 * Book · Blind (assinatura da direção A): o ebook em vetor, com a capa âmbar como uma persiana de 14 lâminas.
 * Cada lâmina é uma faixa escura ancorada na base da lâmina; "fechar" é só scaleY (transform), sem brilho.
 * - `night` (1–14) desenha o estado parado: noite 1 = persiana aberta, noite 14 = fechada.
 * - `progress` (0→1, ligado à rolagem) fecha as lâminas uma a uma; sem ele a capa fica parada.
 */

const SLATS = 14;
const CLOSED = 0.9; // a lâmina fechada ainda deixa um fio de luz
// Noite 1: as lâminas de cima quase abertas, as de baixo mais fechadas (o desenho do 05).
const openAt = (i: number) => 0.08 + 0.62 * Math.pow(i / (SLATS - 1), 1.35);
const closedCount = (night: number) => Math.round(((Math.min(Math.max(night, 1), SLATS) - 1) * SLATS) / (SLATS - 1));

// Geometria (viewBox 470×690): frente com skewY, lombada à esquerda e corte das páginas no topo.
const FACE = { x: 30, y: 52, w: 440, h: 618 };
const SKEW = -6.74; // graus: a borda de cima sobe 52 px ao longo dos 440 px da frente
const BLIND = { top: 292, bottom: 546 };
const slatH = (BLIND.bottom - BLIND.top) / SLATS;
const slatEase = cubicBezier(...easing.slat);

// Cada lâmina fecha numa janela da rolagem; o atraso entre lâminas segue a razão 60 ms / 900 ms do 07.
const WINDOW = 0.42;
const STEP = 0.03;

function Slat({ i, night, progress }: { i: number; night: number; progress?: MotionValue<number> }) {
  const start = i * STEP;
  const fallback = useMotionValue(0);
  const scale = useTransform(progress ?? fallback, [start, start + WINDOW], [openAt(i), CLOSED], { ease: slatEase });
  const still = i < closedCount(night) ? CLOSED : openAt(i);
  return (
    <motion.rect
      x={0}
      y={BLIND.top + i * slatH}
      width={FACE.w}
      height={slatH}
      className="fill-on-primary"
      style={{
        scaleY: progress ? scale : still,
        transformBox: 'fill-box',
        transformOrigin: '50% 100%',
      }}
    />
  );
}

export function Book({
  night = 1,
  progress,
  label,
  className,
}: {
  night?: number;
  progress?: MotionValue<number>;
  label?: string;
  className?: string;
}) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '');
  const g = (name: string) => `${name}-${uid}`;
  const words = PRODUCT.split(' ');

  return (
    <svg
      viewBox="0 0 470 690"
      className={cn('block h-auto w-full overflow-visible', className)}
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    >
      <defs>
        <linearGradient id={g('face')} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" style={{ stopColor: 'var(--color-cover-light)' }} />
          <stop offset="0.55" style={{ stopColor: 'var(--color-primary)' }} />
          <stop offset="1" style={{ stopColor: 'var(--color-primary-hover)' }} />
        </linearGradient>
        {/* Luz de um lado só: a borda direita escurece, sem halo em volta. */}
        <linearGradient id={g('side')} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0.55" style={{ stopColor: 'var(--color-bg)', stopOpacity: 0 }} />
          <stop offset="1" style={{ stopColor: 'var(--color-bg)', stopOpacity: 0.32 }} />
        </linearGradient>
        <linearGradient id={g('base')} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" style={{ stopColor: 'var(--color-cover-shade)' }} />
          <stop offset="0.35" style={{ stopColor: 'var(--color-on-primary)' }} />
          <stop offset="1" style={{ stopColor: 'var(--color-cover-shade)' }} />
        </linearGradient>
        <linearGradient id={g('spine')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" style={{ stopColor: 'var(--color-spine)' }} />
          <stop offset="1" style={{ stopColor: 'var(--color-spine-dark)' }} />
        </linearGradient>
        <clipPath id={g('clip')}>
          <rect x={0} y={0} width={FACE.w} height={FACE.h} />
        </clipPath>
      </defs>

      {/* corte das páginas e lombada */}
      <polygon points="6,48 446,-4 470,0 30,52" className="fill-pages" />
      <polygon points="6,48 30,52 30,670 6,664" fill={`url(#${g('spine')})`} />

      <g transform={`translate(${FACE.x} ${FACE.y}) skewY(${SKEW})`} clipPath={`url(#${g('clip')})`}>
        <rect width={FACE.w} height={FACE.h} fill={`url(#${g('face')})`} />
        <text className="fill-on-primary font-display" fontWeight={700} fontSize={66} letterSpacing={-0.5}>
          {words.map((w, k) => (
            <tspan key={w} x={42} y={112 + k * 72}>
              {w}
            </tspan>
          ))}
        </text>
        {Array.from({ length: SLATS }, (_, i) => (
          <Slat key={i} i={i} night={night} progress={progress} />
        ))}
        <rect y={BLIND.bottom} width={FACE.w} height={FACE.h - BLIND.bottom} fill={`url(#${g('base')})`} />
        <rect width={FACE.w} height={FACE.h} fill={`url(#${g('side')})`} />
      </g>
    </svg>
  );
}
