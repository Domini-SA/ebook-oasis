import { notFound } from '@/shared/content';
import { Book, ButtonLink, Eyebrow, ShortPage } from '@/shared/design-system';

// 404: dois caminhos de saída e a capa parada na noite 14 (persiana fechada). Sem erro técnico.
export function NotFoundPage() {
  return (
    <ShortPage>
      <div className="grid items-center gap-x-24 gap-y-14 md:grid-cols-[minmax(0,1fr)_minmax(0,22rem)]">
        <div>
          <ShortPage.Item>
            <Eyebrow>{notFound.eyebrow}</Eyebrow>
          </ShortPage.Item>
          <ShortPage.Item as="h1" className="mt-5 display text-display-xl">
            {notFound.title.map((l) => (
              <span key={l} className="block">
                {l}
              </span>
            ))}
          </ShortPage.Item>
          <ShortPage.Item as="p" className="mt-6 max-w-[34rem] text-body-l text-text-soft">
            {notFound.body}
          </ShortPage.Item>
          <ShortPage.Item className="mt-8 flex flex-col gap-4 sm:flex-row">
            <ButtonLink href="/">{notFound.home}</ButtonLink>
            <ButtonLink href="/access" variant="secondary">
              {notFound.library}
            </ButtonLink>
          </ShortPage.Item>
        </div>
        <ShortPage.Item className="mx-auto w-[60%] max-w-[22rem] md:w-full">
          <Book night={14} />
        </ShortPage.Item>
      </div>
    </ShortPage>
  );
}
