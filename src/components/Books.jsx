import React, { useEffect, useRef, useState } from 'react';
import { C, F, R } from '../theme';
import { SHELF } from '../data';
import { note } from '../track';

/* On the nightstand: real covers (loaded from Open Library; a typeset cover stands in if one fails),
   and each opens a paper note, styled like the owner's note under the hero. */

const TONES = [C.sage, '#A88878', '#7B96A6', C.dust, C.matcha, '#9B7D4A', C.red, '#2B4C8C'];
// by cover id, or by ISBN for the exact edition; default=false makes a missing cover fail so the typeset one shows
const coverUrl = (b) => (b.isbn ? `https://covers.openlibrary.org/b/isbn/${b.isbn}-M.jpg?default=false` : `https://covers.openlibrary.org/b/id/${b.cover}-M.jpg`);

const Cover = ({ b, i, h }) => {
  const [failed, setFailed] = useState(!b.cover && !b.isbn);
  const w = Math.round(h * 0.66);
  if (failed) {
    const long = Math.max(...b.title.split(' ').map((x) => x.length));
    return (
      <span className="bc-type" style={{ width: w, height: h, background: TONES[i % TONES.length] }}>
        <span style={{ fontFamily: F.display, fontSize: Math.min(h * 0.09, (w - 24) / (long * 0.56)), lineHeight: 1.05 }}>{b.title}</span>
        <span style={{ fontFamily: F.label, fontSize: 9, letterSpacing: '0.12em', textTransform: 'uppercase', opacity: 0.8 }}>{b.author}</span>
      </span>
    );
  }
  return <img src={coverUrl(b)} alt="" width={w} height={h} loading="lazy" decoding="async" onError={() => setFailed(true)}
    style={{ width: w, height: h, objectFit: 'cover', display: 'block', background: TONES[i % TONES.length] }} />;
};

/* the note card a book opens into */
const NoteCard = ({ b, i, close }) => {
  const btn = useRef(null);
  useEffect(() => {
    const prev = document.activeElement;
    const o = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    btn.current?.focus();
    const k = (e) => { if (e.key === 'Escape') close(); };
    window.addEventListener('keydown', k);
    return () => { window.removeEventListener('keydown', k); document.body.style.overflow = o; prev?.focus?.(); };
  }, [close]);
  return (
    <div className="bn-wrap" role="dialog" aria-modal="true" aria-label={`My note on ${b.title}`} onClick={(e) => { if (e.target === e.currentTarget) close(); }}>
      <div className="bn keep-paper">
        <span aria-hidden="true" className="bn-pin" />
        <button ref={btn} type="button" className="bn-x" onClick={close} aria-label="Close note">✕</button>
        <div className="bn-cover"><Cover b={b} i={i} h={260} /></div>
        <div className="bn-body">
          <span style={{ fontFamily: F.label, fontSize: 11, fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', color: C.muted }}>
            {b.now ? 'Reading now' : 'The idea I kept'} · {b.author}
          </span>
          <h3 style={{ margin: '8px 0 0', fontFamily: F.display, fontWeight: 400, fontSize: 'clamp(26px, 3.4vw, 36px)', lineHeight: 1.05, color: C.ink }}>{b.title}</h3>
          <p style={{ margin: '16px 0 0', fontFamily: F.body, fontSize: 'clamp(17px, 1.6vw, 19px)', lineHeight: 1.6, color: C.ink }}>{b.insight}</p>
        </div>
      </div>
    </div>
  );
};

export const Nightstand = ({ title, hint }) => {
  const [open, setOpen] = useState(null);
  const close = React.useCallback(() => setOpen(null), []);
  const b = open != null ? SHELF.books[open] : null;
  return (
    <div>
      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'baseline', justifyContent: 'space-between', gap: '8px 32px' }}>
        <h3 style={{ margin: 0, fontFamily: F.display, fontWeight: 400, fontSize: 'clamp(30px, 4vw, 44px)', color: C.paper }}>{title}</h3>
        <span style={{ fontFamily: F.label, fontSize: 11, fontWeight: 600, letterSpacing: '0.18em', textTransform: 'uppercase', color: C.dust }}>{hint}</span>
      </div>
      <div className="ns">
        {SHELF.books.map((x, i) => (
          <button key={x.title} type="button" className="ns-book" onClick={() => { setOpen(i); note(`book-${i}`, x.title); }}
            aria-label={`${x.title} by ${x.author}. Open my note`} style={{ '--t': `${(i % 3) - 1}deg` }}>
            <Cover b={x} i={i} h={200} />
            {x.now && <span className="ns-now">reading</span>}
          </button>
        ))}
      </div>
      {b && <NoteCard b={b} i={open} close={close} />}
    </div>
  );
};

export const BOOKS_CSS = `
.ns { margin-top: 28px; display: flex; gap: clamp(14px, 2vw, 24px); overflow-x: auto; padding: 14px 4px 22px; scroll-snap-type: x proximity;
  scrollbar-width: thin; scrollbar-color: ${C.inkSoft} transparent; }
.ns-book { position: relative; flex-shrink: 0; scroll-snap-align: start; padding: 0; border: 0; background: none; cursor: pointer; border-radius: 3px 6px 6px 3px; overflow: hidden;
  box-shadow: inset 5px 0 0 rgba(0,0,0,.25), 0 16px 30px rgba(0,0,0,.45); rotate: var(--t); transition: translate .35s cubic-bezier(.2,.7,.2,1), rotate .35s; }
.ns-book:hover, .ns-book:focus-visible { translate: 0 -10px; rotate: 0deg; }
.ns-now { position: absolute; top: 8px; right: -26px; rotate: 45deg; width: 100px; text-align: center; background: ${C.gold}; color: ${C.ink};
  font-family: ${F.label}; font-size: 9px; font-weight: 700; letter-spacing: .12em; text-transform: uppercase; padding: 3px 0; }
.bc-type { display: flex; flex-direction: column; justify-content: space-between; padding: 14px 12px; color: ${C.card}; text-align: left; box-sizing: border-box; }

.bn-wrap { position: fixed; inset: 0; z-index: 200; background: rgba(7,10,16,.78); display: flex; align-items: center; justify-content: center; padding: 20px; }
.bn { position: relative; display: flex; flex-wrap: wrap; gap: 28px; align-items: flex-start; max-width: 680px; width: 100%; max-height: calc(100vh - 40px); overflow-y: auto;
  border: 2px solid ${C.ink}; border-radius: ${R.md}px; padding: clamp(24px, 4vw, 34px); box-shadow: 8px 8px 0 ${C.sand}; rotate: -0.6deg; animation: bnIn .45s cubic-bezier(.2,.8,.2,1) both; }
.bn-pin { position: absolute; top: 10px; left: 50%; margin-left: -11px; width: 22px; height: 22px; border-radius: 50%; background: ${C.red}; border: 2.5px solid ${C.ink}; }
.bn-cover { flex: 0 0 auto; border-radius: 3px 6px 6px 3px; overflow: hidden; box-shadow: inset 5px 0 0 rgba(0,0,0,.25), 0 14px 26px rgba(15,32,56,.25); }
.bn-body { flex: 1 1 300px; min-width: 0; }
.bn-x { position: absolute; top: 10px; right: 10px; width: 44px; height: 44px; border-radius: 50%; border: 1.5px solid ${C.ink}; background: ${C.card}; color: ${C.ink}; cursor: pointer; }
@keyframes bnIn { from { opacity: 0; translate: 0 24px; scale: .97; } to { opacity: 1; translate: 0 0; scale: 1; } }
@media (max-width: 560px) { .bn-cover { display: none; } }
@media (prefers-reduced-motion: reduce) {
  .bn { animation: none; }
  .ns-book { transition: none; }
}
`;
