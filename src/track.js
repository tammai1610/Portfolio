/* What the visitor opened or lingered on, for the receipt in "Say hi".
   Lives in this browser only (sessionStorage); nothing is ever sent anywhere. */
import { useEffect, useSyncExternalStore } from 'react';

const KEY = 'tams-receipt';
let items = [];
try { items = JSON.parse(sessionStorage.getItem(KEY) || '[]'); } catch { items = []; }
const subs = new Set();

export const note = (id, label, kind = 'opened') => {
  if (items.some((x) => x.id === id)) return;
  items = [...items, { id, label, kind }];
  try { sessionStorage.setItem(KEY, JSON.stringify(items)); } catch { /* private mode: keep in memory */ }
  subs.forEach((f) => f());
};

const subscribe = (f) => { subs.add(f); return () => subs.delete(f); };
export const useReceipt = () => useSyncExternalStore(subscribe, () => items, () => items);

/* Logs a "lingered" line once the element has been on screen for `ms` straight */
export const useLinger = (ref, id, label, ms = 5000) => {
  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    let t = null;
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { if (!t) t = setTimeout(() => note(id, label, 'lingered'), ms); }
      else { clearTimeout(t); t = null; }
    }, { threshold: 0.2 });
    obs.observe(el);
    return () => { obs.disconnect(); clearTimeout(t); };
  }, [ref, id, label, ms]);
};
