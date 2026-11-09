import type { ReactNode } from 'react';

import { inside, type Piece } from '@/shared/content';
import { Book, ChecklistPiece, cn, Eyebrow, PlanPiece, Reveal, Section, WorksheetPiece } from '@/shared/design-system';

/*
 * "Natureza-morta numa prateleira": as quatro peças acesas, apoiadas na mesma linha.
 * Sem caixas iguais: cada peça tem o tamanho do próprio objeto. No mobile, duas prateleiras de duas.
 */
const objects: Record<Piece['id'], { node: ReactNode; shelf: string }> = {
  guide: { node: <Book className="w-[96%] lg:w-[92%]" />, shelf: 'h-[14.5rem] sm:h-[20rem] lg:h-[27.5rem]' },
  plan: { node: <PlanPiece className="w-[90%]" />, shelf: 'h-[14.5rem] sm:h-[20rem] lg:h-[27.5rem]' },
  worksheet: { node: <WorksheetPiece className="w-full" />, shelf: 'h-[9rem] sm:h-[13rem] lg:h-[27.5rem]' },
  checklist: { node: <ChecklistPiece className="w-[78%] lg:w-full" />, shelf: 'h-[9rem] sm:h-[13rem] lg:h-[27.5rem]' },
};

export function Inside() {
  return (
    <Section id="inside" labelledBy="inside-title">
      <Reveal>
        <Eyebrow>{inside.eyebrow}</Eyebrow>
      </Reveal>
      <Reveal as="h2" i={1} id="inside-title" className="mt-5 display text-h1">
        {inside.title}
      </Reveal>
      <ul className="mt-12 grid grid-cols-2 gap-x-4 gap-y-12 md:mt-16 lg:grid-cols-[1.15fr_1fr_1.3fr_0.62fr] lg:gap-x-10 xl:gap-x-12">
        {inside.pieces.map((p, i) => (
          <li key={p.id}>
            <Reveal light i={i}>
              <div className={cn('flex items-end border-b border-divider', objects[p.id].shelf)}>
                {objects[p.id].node}
              </div>
            </Reveal>
            <Reveal i={i + 1}>
              <h3 className="mt-6 display text-h3 font-normal text-ink">{p.title}</h3>
              <p className="mt-1 text-body-s text-text-soft">
                {p.format}
                <span className="hidden lg:inline"> · {p.sub}</span>
              </p>
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  );
}
