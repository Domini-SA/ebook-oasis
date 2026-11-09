import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useEffect, useId, useState, type FormEvent, type ReactNode } from 'react';

import { access, type LibraryItem } from '@/shared/content';
import { Button, ButtonLink, cn, Eyebrow, NightRuler, Notice, ShortPage } from '@/shared/design-system';
import { duration, easing, libraryItem, libraryList } from '@/shared/motion/tokens';
import { navigate, useLocation } from '@/shared/router';

import { clearSession, readSession, writeSession, type Session } from './session';

type View = 'signIn' | 'sent' | 'expired' | 'empty' | 'library';

/**
 * Entrada (link mágico) e biblioteca. Estados de demonstração por URL:
 * ?token=demo (link válido) · ?token=expired · ?order=pending · ?files=preparing · ?download=fail.
 */
export function AccessPage() {
  const { search } = useLocation();
  const [, setSignedOut] = useState(0);
  const [sentTo, setSentTo] = useState<string | null>(null);
  const token = search.get('token');
  const pending = search.get('order') === 'pending';

  // Link mágico válido: abre a sessão e tira o token da URL (não fica no histórico).
  useEffect(() => {
    if (token !== 'demo') return;
    writeSession(sentTo ?? readSession()?.email ?? 'maya@example.com');
    navigate('/access', { replace: true });
  }, [token, sentTo]);

  // A sessão é relida a cada render: o link mágico pode tê-la acabado de gravar.
  const current = readSession();
  let view: View = 'signIn';
  if (token === 'expired') view = 'expired';
  else if (pending) view = 'empty';
  else if (current) view = 'library';
  else if (sentTo) view = 'sent';

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={view}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0, transition: { duration: duration.reduced } }}
      >
        {view === 'signIn' && <SignIn onSent={setSentTo} />}
        {view === 'sent' && sentTo && (
          <Simple title={access.sent.title} body={access.sent.body(sentTo)}>
            <ButtonLink href="/access?token=demo">{access.sent.demo}</ButtonLink>
            <Button variant="secondary" onClick={() => setSentTo(null)}>
              {access.sent.other}
            </Button>
          </Simple>
        )}
        {view === 'expired' && (
          <Simple title={access.expired.title} body={access.expired.body}>
            <ButtonLink href="/access">{access.expired.cta}</ButtonLink>
          </Simple>
        )}
        {view === 'empty' && <Empty />}
        {view === 'library' && current && (
          <Library
            session={current}
            preparing={search.get('files') === 'preparing'}
            fail={search.get('download') === 'fail'}
            onSignOut={() => {
              clearSession();
              setSentTo(null);
              setSignedOut((n) => n + 1);
            }}
          />
        )}
      </motion.div>
    </AnimatePresence>
  );
}

function Spinner({ className }: { className?: string }) {
  const reduce = useReducedMotion();
  return (
    <motion.span
      aria-hidden
      className={cn(
        'inline-block size-3.5 shrink-0 rounded-full border-2 border-primary/25 border-t-primary',
        className,
      )}
      animate={reduce ? undefined : { rotate: 360 }}
      transition={{ repeat: Infinity, duration: 0.9, ease: 'linear' }}
    />
  );
}

function Simple({ title, body, children }: { title: string; body: string; children?: ReactNode }) {
  return (
    <ShortPage>
      <div className="mx-auto max-w-[35rem]">
        <ShortPage.Item>
          <Eyebrow>{access.eyebrow}</Eyebrow>
        </ShortPage.Item>
        <ShortPage.Item as="h1" className="mt-5 display text-h1">
          {title}
        </ShortPage.Item>
        <ShortPage.Item as="p" className="mt-6 text-body-l text-text-soft">
          <span role="status">{body}</span>
        </ShortPage.Item>
        {children && <ShortPage.Item className="mt-8 flex flex-col gap-4 sm:flex-row">{children}</ShortPage.Item>}
      </div>
    </ShortPage>
  );
}

function SignIn({ onSent }: { onSent: (email: string) => void }) {
  const id = useId();
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [sending, setSending] = useState(false);

  function submit(e: FormEvent) {
    e.preventDefault();
    if (sending) return;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) {
      setError(access.signIn.error);
      return;
    }
    setSending(true);
    window.setTimeout(() => onSent(email.trim()), 900);
  }

  return (
    <ShortPage>
      <div className="mx-auto max-w-[35rem]">
        <ShortPage.Item>
          <Eyebrow>{access.eyebrow}</Eyebrow>
        </ShortPage.Item>
        <ShortPage.Item as="h1" className="mt-5 display text-h1">
          {access.signIn.title}
        </ShortPage.Item>
        <ShortPage.Item as="p" className="mt-6 text-body-l text-text-soft">
          {access.signIn.body}
        </ShortPage.Item>
        <ShortPage.Item>
          <form noValidate onSubmit={submit} className="mt-8">
            <label htmlFor={id} className="block text-body-s text-ink">
              {access.signIn.label}
            </label>
            <input
              id={id}
              type="email"
              autoComplete="email"
              inputMode="email"
              placeholder={access.signIn.placeholder}
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setError('');
              }}
              aria-invalid={!!error}
              aria-describedby={error ? `${id}-err` : `${id}-hint`}
              readOnly={sending}
              className={cn(
                'mt-2 block min-h-14 w-full border bg-surface px-4 text-body-m text-ink transition-colors duration-(--motion-duration-fast) placeholder:text-text-soft focus:border-ink',
                error ? 'border-error' : 'border-border',
              )}
            />
            {error ? (
              <p id={`${id}-err`} className="mt-2 flex items-center gap-2 text-body-s text-error">
                <svg aria-hidden viewBox="0 0 20 20" className="size-4 shrink-0" fill="none">
                  <circle cx="10" cy="10" r="8.25" stroke="currentColor" strokeWidth="1.5" />
                  <path d="M10 5.5v5.5M10 13.5v1" stroke="currentColor" strokeWidth="1.75" />
                </svg>
                {error}
              </p>
            ) : (
              <p id={`${id}-hint`} className="mt-2 text-body-s text-text-soft">
                {access.signIn.hint}
              </p>
            )}
            <Button type="submit" aria-busy={sending} className="mt-6 w-full">
              {sending ? access.signIn.sending : access.signIn.submit}
            </Button>
            <p className="mt-5 text-body-s text-text-soft">{access.signIn.help}</p>
          </form>
        </ShortPage.Item>
      </div>
    </ShortPage>
  );
}

// Demonstração: depois de 8 s o pagamento "confirma" e a biblioteca abre.
function Empty() {
  useEffect(() => {
    const t = window.setTimeout(() => {
      writeSession(readSession()?.email ?? 'maya@example.com');
      navigate('/access', { replace: true });
    }, 8_000);
    return () => window.clearTimeout(t);
  }, []);
  return (
    <Simple title={access.empty.title} body={access.empty.body}>
      <p className="flex items-center gap-3 text-body-s text-text-soft">
        <Spinner />
        {access.empty.checking}
      </p>
    </Simple>
  );
}

function Library({
  session,
  onSignOut,
  preparing: preparingAtStart,
  fail,
}: {
  session: Session;
  onSignOut: () => void;
  preparing: boolean;
  fail: boolean;
}) {
  // "Arquivos sendo preparados" (com o e-mail em cada página): a tela se atualiza sozinha.
  const [preparing, setPreparing] = useState(preparingAtStart);
  useEffect(() => {
    if (!preparing) return;
    const t = window.setTimeout(() => setPreparing(false), 6_000);
    return () => window.clearTimeout(t);
  }, [preparing]);

  return (
    <ShortPage className="min-h-0 pt-8 pb-12 md:pt-10 md:pb-16">
      <ShortPage.Item className="flex flex-wrap items-center justify-end gap-x-5 text-body-s">
        <span className="text-text-soft">{session.email}</span>
        <button type="button" onClick={onSignOut} className="min-h-11 text-ink underline-offset-4 hover:underline">
          {access.library.signOut}
        </button>
      </ShortPage.Item>
      <ShortPage.Item>
        <Eyebrow className="mt-4">{access.eyebrow}</Eyebrow>
      </ShortPage.Item>
      <ShortPage.Item as="h1" className="mt-5 display text-h1">
        {access.library.title}
      </ShortPage.Item>
      <ShortPage.Item as="p" className="mt-3 text-body-m text-text-soft">
        {access.library.bought}
      </ShortPage.Item>

      <AnimatePresence initial={false}>
        {preparing && (
          <motion.div
            className="overflow-hidden"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: duration.base, ease: easing.standard }}
          >
            <p role="status" className="mt-8 flex gap-3 border border-primary px-6 py-4 text-body-m text-ink">
              <Spinner className="mt-1" />
              {access.library.preparingNote}
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.ul variants={libraryList} className="mt-8 flex flex-col gap-2">
        {access.library.items.map((it, i) => (
          <motion.li
            key={it.title}
            variants={libraryItem}
            className="flex flex-wrap items-center justify-between gap-x-6 gap-y-4 bg-surface px-5 py-5 md:px-6"
          >
            <div className="min-w-0">
              <h2 className="display text-h3 font-normal">{it.title}</h2>
              {preparing && i > 0 ? (
                <p className="mt-1 flex items-center gap-2 text-body-s text-primary">
                  <Spinner />
                  {access.library.preparing}
                </p>
              ) : (
                <p className="mt-1 text-body-s text-text-soft">{it.format}</p>
              )}
            </div>
            <Download item={it} fail={fail} disabled={preparing && i > 0} />
          </motion.li>
        ))}
      </motion.ul>

      <ShortPage.Item className="mt-10">
        <h2 className="label text-ink">{access.library.rulerTitle}</h2>
        <NightRuler done={1} className="mt-5" />
        <p className="mt-5 text-body-s text-text-soft">{access.library.rulerNote}</p>
      </ShortPage.Item>
      <ShortPage.Item>
        <Notice className="mt-10" />
      </ShortPage.Item>
    </ShortPage>
  );
}

function Download({ item, fail, disabled }: { item: LibraryItem; fail: boolean; disabled: boolean }) {
  const [status, setStatus] = useState<'idle' | 'starting' | 'ready' | 'failed'>('idle');
  const text = {
    idle: access.library.download,
    starting: access.library.downloading,
    ready: access.library.ready,
    failed: access.library.failed,
  }[status];

  function run() {
    if (status === 'starting') return;
    setStatus('starting');
    window.setTimeout(() => setStatus(fail ? 'failed' : 'ready'), 1100);
  }

  return (
    <Button
      variant="secondary"
      onClick={run}
      disabled={disabled}
      aria-label={`${access.library.download}: ${item.title}`}
      className="min-w-[9.5rem] disabled:border-divider disabled:bg-transparent"
    >
      <span className="sr-only" aria-live="polite">
        {status !== 'idle' ? text : ''}
      </span>
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={status}
          aria-hidden
          className={cn(status === 'failed' && 'text-error')}
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 4 }}
          transition={{ duration: duration.fast, ease: easing.out }}
        >
          {text}
        </motion.span>
      </AnimatePresence>
    </Button>
  );
}
