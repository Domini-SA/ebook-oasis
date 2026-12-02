import glassesImg from '@/assets/photos/glasses-book-bed.jpg';
import { SAMPLE_PDF, sample } from '@/shared/content';
import { ButtonLink, Eyebrow, Reveal, Section } from '@/shared/design-system';

// A página acesa da amostra, inclinada sobre a superfície. A noite 03 inteira está no PDF grátis.
function SamplePage() {
  const p = sample.page;
  return (
    <div className="@container mx-auto w-[86%] max-w-[29rem] rotate-[3.5deg] md:w-full">
      <div className="flex aspect-[440/560] flex-col bg-linear-to-b from-cover-light via-primary to-primary-hover px-[9%] pt-[10%] text-on-primary">
        <p className="text-[3.2cqw] font-semibold tracking-[0.08em] uppercase">{p.label}</p>
        <p className="mt-[5%] font-display text-[9.4cqw] leading-[1.08] font-bold">
          {p.title.map((l) => (
            <span key={l} className="block">
              {l}
            </span>
          ))}
        </p>
        <p className="mt-[6%] text-[3.7cqw] leading-[1.5]">{p.body}</p>
        <p className="mt-[5%] text-[3.7cqw] leading-[1.5] font-medium">{p.step}</p>
        <div aria-hidden className="-mx-[9%] mt-auto flex flex-col gap-[2.2cqw] pb-[3cqw]">
          <span className="h-[3.2cqw] bg-cover-shade/80" />
          <span className="h-[4.4cqw] bg-cover-shade/90" />
          <span className="h-[5.6cqw] bg-cover-shade" />
        </div>
      </div>
    </div>
  );
}

export function Sample() {
  return (
    <Section id="sample" tone="surface" labelledBy="sample-title" className="overflow-hidden">
      <div className="grid items-center gap-y-14 lg:grid-cols-2 lg:gap-x-24">
        <Reveal light>
          <SamplePage />
        </Reveal>
        <div>
          <Reveal>
            <Eyebrow>{sample.eyebrow}</Eyebrow>
          </Reveal>
          <Reveal as="h2" i={1} id="sample-title" className="mt-5 display text-h1">
            {sample.title.map((l) => (
              <span key={l} className="block">
                {l}
              </span>
            ))}
          </Reveal>
          <Reveal as="p" i={2} className="mt-6 max-w-[30rem] text-body-l text-text-soft">
            {sample.body}
          </Reveal>
          <Reveal i={3} className="mt-8">
            <ButtonLink href={SAMPLE_PDF} variant="secondary" download="fourteen-quiet-nights-night-03.pdf">
              {sample.cta}
            </ButtonLink>
          </Reveal>
          <Reveal light i={4} className="mt-12 max-w-[30rem]">
            <img
              src={glassesImg}
              alt={sample.photoAlt}
              width={1024}
              height={683}
              loading="lazy"
              decoding="async"
              className="aspect-[3/2] w-full object-cover object-[30%_70%]"
            />
          </Reveal>
        </div>
      </div>
    </Section>
  );
}
