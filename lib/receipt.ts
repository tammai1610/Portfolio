/*
 * The receipt at the counter. Everything stays in this browser (localStorage).
 * Nothing is ever sent anywhere: no network calls, no cookies, no analytics.
 */
export type ReceiptData = { visits: number; items: string[] };

const KEY = 'tam-shop-receipt';
const SESSION = 'tam-shop-visit-counted';
export const RECEIPT_EVENT = 'receipt:update';

export function readReceipt(): ReceiptData {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) {
      const d = JSON.parse(raw) as ReceiptData;
      if (typeof d.visits === 'number' && Array.isArray(d.items)) return d;
    }
  } catch {}
  return { visits: 0, items: [] };
}

function write(d: ReceiptData) {
  try {
    localStorage.setItem(KEY, JSON.stringify(d));
  } catch {}
  window.dispatchEvent(new Event(RECEIPT_EVENT));
}

/** Counts one visit per browser session. */
export function countVisit() {
  try {
    if (sessionStorage.getItem(SESSION)) return;
    sessionStorage.setItem(SESSION, '1');
  } catch {}
  const d = readReceipt();
  write({ ...d, visits: d.visits + 1 });
}

export function addItem(label: string) {
  const d = readReceipt();
  if (d.items.includes(label)) return;
  write({ ...d, items: [...d.items, label].slice(-14) });
}

export function clearReceipt() {
  write({ visits: readReceipt().visits, items: [] });
}
