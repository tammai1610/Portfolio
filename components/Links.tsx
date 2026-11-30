import Link from 'next/link';
import { COUNTER, mailto } from '@/content/site';

/** The one main button on every page. Same label, same place it leads: Tam's inbox. */
export function EmailButton({ small, subject, label = COUNTER.cta }: { small?: boolean; subject?: string; label?: string }) {
  return (
    <a className={`tag tag--red${small ? ' tag--small' : ''}`} href={mailto(subject)} data-receipt-click="Pressed Email me">
      {label}
    </a>
  );
}

export function TagLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link className="tag" href={href}>
      {children}
    </Link>
  );
}

/** Underlined text link with an arrow. External links open in a new tab and say so. */
export function ArrowLink({
  href,
  children,
  className,
  download,
  receipt,
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
  download?: boolean;
  receipt?: string;
}) {
  const external = /^https?:/.test(href);
  const file = href.endsWith('.pdf');
  const cls = ['link', external || file ? 'link--ext' : '', className].filter(Boolean).join(' ');
  const arrow = (
    <span className="link__arrow" aria-hidden="true">
      {external || file ? '↗' : '→'}
    </span>
  );
  if (external || file) {
    return (
      <a className={cls} href={href} target="_blank" rel="noopener noreferrer" download={download || undefined} data-receipt-click={receipt}>
        {children}
        {arrow}
        <span className="visually-hidden"> (opens in a new tab)</span>
      </a>
    );
  }
  return (
    <Link className={cls} href={href} data-receipt-click={receipt}>
      {children}
      {arrow}
    </Link>
  );
}

/** Shows [bracketed] copy as a visible placeholder so nothing unfinished hides. */
export function Copy({ text }: { text: string }) {
  if (/^\[.*\]$/.test(text.trim())) return <span className="placeholder">{text}</span>;
  return <>{text}</>;
}
