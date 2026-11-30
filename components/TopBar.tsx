'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef } from 'react';
import { NAV, SITE } from '@/content/site';
import { EmailButton } from './Links';

export function TopBar() {
  const path = usePathname();
  const menu = useRef<HTMLDetailsElement>(null);

  // Close the phone menu after navigating or pressing Escape.
  useEffect(() => {
    menu.current?.removeAttribute('open');
  }, [path]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && menu.current?.open) {
        menu.current.removeAttribute('open');
        menu.current.querySelector('summary')?.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);

  const links = NAV.map((n) => (
    <Link key={n.href} href={n.href} aria-current={path === n.href ? 'page' : undefined} onClick={() => menu.current?.removeAttribute('open')}>
      {n.label}
    </Link>
  ));

  return (
    <header className="bar">
      <div className="wrap bar__inner">
        <Link href="/" className="brand" aria-label={`${SITE.name}, ${SITE.shop}, home`}>
          {SITE.name}
          <span className="brand__shop">Souvenir Shop</span>
        </Link>
        <nav className="bar__nav" aria-label="Main">
          {links}
        </nav>
        <div className="bar__actions">
          <a className="bar__resume" href={SITE.resume} target="_blank" rel="noopener noreferrer" data-receipt-click="Opened the resume">
            Resume<span className="visually-hidden"> (PDF, opens in a new tab)</span>
          </a>
          <details className="bar__menu" ref={menu}>
            <summary aria-label="Menu">Menu</summary>
            <nav aria-label="Main">
              <ul>
                {links.map((l) => (
                  <li key={l.key}>{l}</li>
                ))}
              </ul>
            </nav>
          </details>
          <EmailButton small />
        </div>
      </div>
    </header>
  );
}
