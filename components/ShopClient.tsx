'use client';

import { usePathname } from 'next/navigation';
import { useEffect } from 'react';
import { addItem, countVisit } from '@/lib/receipt';

const DWELL_MS = 5000;

/**
 * One small observer for the whole shop:
 * 1. [data-settle] objects settle with a spring when they come into view.
 * 2. [data-receipt] displays print on the receipt after 5+ seconds in view.
 * 3. Opening a <details> with data-receipt-open, or clicking [data-receipt-click], prints too.
 * All of it stays in the browser.
 */
export function ShopClient() {
  const path = usePathname();

  useEffect(() => {
    countVisit();
  }, []);

  useEffect(() => {
    const settle = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add('is-in');
            settle.unobserve(e.target);
          }
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.12 },
    );
    document.querySelectorAll('[data-settle]:not(.is-in)').forEach((el) => settle.observe(el));

    const timers = new Map<Element, number>();
    const dwell = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          const label = (e.target as HTMLElement).dataset.receipt;
          if (!label) continue;
          if (e.isIntersecting) {
            if (!timers.has(e.target)) timers.set(e.target, window.setTimeout(() => addItem(label), DWELL_MS));
          } else {
            window.clearTimeout(timers.get(e.target));
            timers.delete(e.target);
          }
        }
      },
      { threshold: 0.35 },
    );
    document.querySelectorAll('[data-receipt]').forEach((el) => dwell.observe(el));

    const onToggle = (e: Event) => {
      const el = e.target as HTMLDetailsElement;
      if (el.open && el.dataset.receiptOpen) addItem(el.dataset.receiptOpen);
    };
    const onClick = (e: MouseEvent) => {
      const el = (e.target as Element).closest<HTMLElement>('[data-receipt-click]');
      if (el?.dataset.receiptClick) addItem(el.dataset.receiptClick);
    };
    document.addEventListener('toggle', onToggle, true);
    document.addEventListener('click', onClick, true);

    return () => {
      settle.disconnect();
      dwell.disconnect();
      timers.forEach((t) => window.clearTimeout(t));
      document.removeEventListener('toggle', onToggle, true);
      document.removeEventListener('click', onClick, true);
    };
  }, [path]);

  return null;
}
