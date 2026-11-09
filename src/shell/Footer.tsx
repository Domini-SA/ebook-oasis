import { CONTACT, footer, nav } from '@/shared/content';
import { container, Notice } from '@/shared/design-system';
import { Link } from '@/shared/router';

const link = 'inline-flex min-h-11 items-center text-body-s text-ink underline-offset-4 hover:underline';

export function Footer() {
  return (
    <footer className="bg-bg">
      <div className={`${container} pt-6 pb-12 md:pb-14`}>
        <Notice />
        <div className="mt-10 grid gap-10 md:grid-cols-[1fr_auto_auto] md:gap-16">
          <div>
            <p className="font-display text-[1.25rem] font-semibold">{nav.brand}</p>
            <p className="mt-2 text-body-s text-text-soft">{footer.tagline}</p>
          </div>
          <div>
            <h2 className="label text-text-soft">{footer.order.title}</h2>
            <ul className="mt-2">
              {footer.order.links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className={link}>
                    {l.label}
                  </Link>
                </li>
              ))}
              <li>
                <a href={`mailto:${CONTACT}`} className={link}>
                  {footer.order.contact}
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h2 className="label text-text-soft">{footer.legal.title}</h2>
            <ul className="mt-2">
              {footer.legal.links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className={link}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <p className="mt-12 text-body-s text-text-soft">{footer.copyright}</p>
      </div>
    </footer>
  );
}
