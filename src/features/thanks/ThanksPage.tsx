import { ORDER_KEY } from '@/features/checkout/api';
import { thanks } from '@/shared/content';
import { Book, ButtonLink, Eyebrow, NightRuler, Notice, ShortPage } from '@/shared/design-system';
import { useLocation } from '@/shared/router';

function savedOrderId(): string | undefined {
  try {
    return (JSON.parse(window.sessionStorage.getItem(ORDER_KEY) ?? '{}') as { id?: string }).id;
  } catch {
    return undefined;
  }
}

// Só afirma pagamento quando o provedor devolve a referência (`ref` ou `session_id`). A liberação real vem do webhook.
export function ThanksPage() {
  const { search } = useLocation();
  const ref = search.get('ref');
  const paid = Boolean(ref || search.get('session_id'));
  const id = ref || savedOrderId();

  if (!paid) {
    return (
      <ShortPage>
        <div className="max-w-[44rem]">
          <ShortPage.Item>
            <Eyebrow>{thanks.none.eyebrow}</Eyebrow>
          </ShortPage.Item>
          <ShortPage.Item as="h1" className="mt-5 display text-h1">
            {thanks.none.title}
          </ShortPage.Item>
          <ShortPage.Item as="p" className="mt-6 text-body-l text-text-soft">
            <span role="status">{thanks.none.body}</span>
          </ShortPage.Item>
          <ShortPage.Item className="mt-8 flex flex-col gap-4 sm:flex-row">
            <ButtonLink href="/access">{thanks.cta}</ButtonLink>
            <ButtonLink href="/" variant="secondary">
              {thanks.none.cta}
            </ButtonLink>
          </ShortPage.Item>
        </div>
      </ShortPage>
    );
  }

  return (
    <ShortPage className="min-h-0 pb-12 md:pb-16">
      <div className="grid items-center gap-x-24 gap-y-10 md:grid-cols-[minmax(0,1fr)_minmax(0,22rem)]">
        <div>
          <ShortPage.Item>
            <p className="label text-success">{thanks.eyebrow}</p>
          </ShortPage.Item>
          <ShortPage.Item as="h1" className="mt-5 display text-display-xl">
            {thanks.title.map((l) => (
              <span key={l} className="block">
                {l}
              </span>
            ))}
          </ShortPage.Item>
          <ShortPage.Item as="p" className="mt-6 max-w-[33rem] text-body-l text-text-soft">
            <span role="status">{thanks.body}</span>
          </ShortPage.Item>
          {id && (
            <ShortPage.Item as="p" className="mt-3 text-body-s text-text-soft tabular-nums">
              {thanks.order(id)}
            </ShortPage.Item>
          )}
          <ShortPage.Item className="mt-8">
            <ButtonLink href="/access">{thanks.cta}</ButtonLink>
          </ShortPage.Item>
          <ShortPage.Item className="mt-10 max-w-[50rem]">
            <NightRuler done={1} />
            <p className="mt-5 text-body-m text-ink">{thanks.step}</p>
          </ShortPage.Item>
        </div>
        <ShortPage.Item className="mx-auto hidden w-full max-w-[22rem] md:block">
          <Book night={1} />
        </ShortPage.Item>
      </div>
      <ShortPage.Item>
        <Notice className="mt-12" />
      </ShortPage.Item>
    </ShortPage>
  );
}
