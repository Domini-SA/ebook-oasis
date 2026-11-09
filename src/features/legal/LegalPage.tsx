import { motion } from 'motion/react';

import { legal } from '@/shared/content';
import { Eyebrow, ShortPage } from '@/shared/design-system';
import { cascadeItem } from '@/shared/motion/tokens';
import { Link } from '@/shared/router';

export function LegalPage({ path }: { path: string }) {
  const doc = legal[path]!;
  const others = Object.entries(legal).filter(([p]) => p !== path);
  return (
    <ShortPage stateKey={path}>
      <ShortPage.Item>
        <Eyebrow>{doc.eyebrow}</Eyebrow>
      </ShortPage.Item>
      <ShortPage.Item as="h1" className="mt-5 max-w-[56rem] display text-h1">
        {doc.title}
      </ShortPage.Item>
      <ShortPage.Item as="p" className="mt-4 text-body-s text-text-soft">
        {doc.updated}
      </ShortPage.Item>
      <div className="mt-10 max-w-[46rem]">
        {doc.sections.map((s) => (
          <motion.section key={s.h} variants={cascadeItem} className="border-t border-divider py-7">
            <h2 className="display text-h3 font-normal">{s.h}</h2>
            <p className="mt-2 text-body-m text-text-soft">{s.p}</p>
          </motion.section>
        ))}
      </div>
      <ShortPage.Item className="flex max-w-[46rem] flex-wrap gap-x-8 gap-y-1 border-t border-divider pt-5">
        {others.map(([p, d]) => (
          <Link
            key={p}
            href={p}
            className="inline-flex min-h-11 items-center label text-ink underline-offset-4 hover:underline"
          >
            {d.eyebrow} →
          </Link>
        ))}
      </ShortPage.Item>
    </ShortPage>
  );
}
