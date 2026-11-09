import { cn } from '../cn';

/*
 * Piece under light (assinatura): as peças do pacote como objetos acesos no preto,
 * com a mesma luz âmbar da capa que desce para a sombra. Tudo em vetor/CSS, escalando por container query.
 */
const lit = 'bg-linear-to-b from-cover-light via-primary to-cover-shade';
const lines = (n: number) => Array.from({ length: n }, (_, i) => i);

export function PlanPiece({ className }: { className?: string }) {
  return (
    <div aria-hidden className={cn('@container relative aspect-[255/350]', className)}>
      {/* folhas de trás: a pilha das 14 noites */}
      <div className="absolute inset-0 translate-x-[4%] -translate-y-[1.5%] bg-spine" />
      <div className="absolute inset-0 translate-x-[2%] -translate-y-[0.75%] bg-cover-deep" />
      <div className={cn('absolute inset-0 flex flex-col p-[8%]', lit)}>
        <p className="font-display text-[11cqw] leading-[1.05] font-bold text-on-primary">
          The
          <br />
          14-Night
          <br />
          Plan
        </p>
        <div className="mt-auto mb-[6%] grid grid-cols-2 gap-x-[8%] gap-y-[3.2cqw]">
          {lines(14).map((i) => (
            <span key={i} className="flex items-center gap-[4%]">
              <span
                className={cn(
                  'size-[4cqw] shrink-0 border border-on-primary',
                  (i === 0 || i === 1 || i === 2) && 'bg-on-primary',
                )}
              />
              <span className="h-px flex-1 bg-on-primary" />
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export function WorksheetPiece({ className }: { className?: string }) {
  const bars = [0.2, 0.32, 0.46, 0.62, 0.78, 0.58, 0.32];
  return (
    <div aria-hidden className={cn('@container relative flex aspect-[342/235] flex-col p-[6%]', lit, className)}>
      <p className="font-display text-[6.8cqw] leading-[1.05] font-bold text-on-primary">
        Screen Reset
        <br />
        Worksheet
      </p>
      <div className="mt-auto flex h-[50%] items-end gap-[4.5%] border-b-2 border-on-primary px-[1%]">
        {bars.map((h, i) => (
          <span key={i} className="flex-1 bg-on-primary" style={{ height: `${h * 100}%` }} />
        ))}
      </div>
    </div>
  );
}

export function ChecklistPiece({ className }: { className?: string }) {
  const widths = [64, 80, 72, 96, 84, 60];
  return (
    <div aria-hidden className={cn('@container relative flex aspect-[150/200] flex-col p-[9%]', lit, className)}>
      <p className="font-display text-[10.5cqw] leading-[1.05] font-bold text-on-primary">
        Wind-Down
        <br />
        Checklist
      </p>
      <ul className="mt-auto mb-[6%] flex flex-col gap-[5cqw]">
        {widths.map((w, i) => (
          <li key={i} className="flex items-center gap-[6%]">
            <span className="size-[6cqw] shrink-0 border border-on-primary" />
            <span className="h-px bg-on-primary" style={{ width: `${w}%` }} />
          </li>
        ))}
      </ul>
    </div>
  );
}
