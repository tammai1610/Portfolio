'use client';

import { useEffect, useState } from 'react';
import { clearReceipt, readReceipt, RECEIPT_EVENT, type ReceiptData } from '@/lib/receipt';
import { COUNTER, SITE, mailto } from '@/content/site';

/** Prints what this visitor looked at. Reads only from this browser's storage. */
export function Receipt() {
  const [data, setData] = useState<ReceiptData | null>(null);
  const r = COUNTER.receipt;

  useEffect(() => {
    const sync = () => setData(readReceipt());
    sync();
    window.addEventListener(RECEIPT_EVENT, sync);
    window.addEventListener('storage', sync);
    return () => {
      window.removeEventListener(RECEIPT_EVENT, sync);
      window.removeEventListener('storage', sync);
    };
  }, []);

  const today = new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  const items = data?.items ?? [];

  return (
    <div className="receipt" data-settle>
      <div className="receipt__head">
        <strong>{r.shop}</strong>
        <span className="muted" suppressHydrationWarning>
          {data ? `${r.visit} ${data.visits || 1} · ${today}` : ' '}
        </span>
      </div>
      <hr />
      <p className="eyebrow">{r.lookedAt}</p>
      {items.length ? (
        <ul className="receipt__lines" aria-live="polite">
          {items.map((it, n) => (
            <li key={it} style={{ '--n': n } as React.CSSProperties}>
              <span>{it}</span>
              <span className="r-right">1</span>
            </li>
          ))}
        </ul>
      ) : (
        <p className="muted">{r.empty}</p>
      )}
      <hr />
      <p className="eyebrow">{r.contact}</p>
      <ul className="receipt__contact">
        <li><a href={mailto()}>Email Tam <span aria-hidden="true">→</span></a></li>
        <li><a href={SITE.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn <span aria-hidden="true">↗</span></a></li>
        <li><a href={SITE.github} target="_blank" rel="noopener noreferrer">GitHub <span aria-hidden="true">↗</span></a></li>
        <li><a href={SITE.resume} download="Tam-Mai-Resume.pdf">{r.take} <span aria-hidden="true">↓</span></a></li>
      </ul>
      <hr />
      <div className="receipt__foot">
        <strong>{r.thanks}</strong>
        <p className="receipt__privacy">{r.privacy}</p>
        {items.length > 0 && (
          <button type="button" className="receipt__clear" onClick={clearReceipt}>
            {r.clear}
          </button>
        )}
      </div>
    </div>
  );
}
