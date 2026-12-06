import React, { useEffect, useRef, useState } from 'react';
import { C, F } from '../theme';
import { SHELF } from '../data';
import { note } from '../track';

/* On the nightstand: real covers (loaded from Open Library; a typeset cover stands in if one fails),
   and each opens a note card with a small drawing of the book's idea. */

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

/* ---------- the drawings: one small picture per idea ---------- */
const ink = C.ink;
const T = ({ x, y, children, a = 'middle', s = 13, c = ink, i = false }) => (
  <text x={x} y={y} textAnchor={a} fontFamily={F.label} fontSize={s} fontStyle={i ? 'italic' : 'normal'} fill={c} letterSpacing=".04em">{children}</text>
);
const VIZ = {
  // net worth climbs, peaks, then is spent down to zero; memories pile up along the way
  zero: (
    <svg viewBox="0 0 320 180" className="viz">
      <line x1="20" y1="150" x2="305" y2="150" stroke={ink} strokeWidth="1.5" />
      <path className="viz-draw" d="M20 150 C 90 140, 130 40, 180 40 S 270 120, 300 150" fill="none" stroke={C.red} strokeWidth="3" />
      {[[60, 120], [110, 80], [150, 52], [200, 48], [240, 82], [275, 118]].map(([x, y], k) => (
        <circle key={k} className="viz-pop" style={{ animationDelay: `${0.5 + k * 0.15}s` }} cx={x} cy={y - 22} r="7" fill={C.gold} stroke={ink} strokeWidth="1.5" />
      ))}
      <T x="300" y="168" a="end" s={11}>zero, on purpose</T>
      <T x="20" y="168" a="start" s={11} c={C.inkSoft}>memories, not savings</T>
    </svg>
  ),
  // separate whose task it is
  tasks: (
    <svg viewBox="0 0 320 180" className="viz">
      <circle className="viz-pop" cx="105" cy="90" r="62" fill={C.gold} fillOpacity=".35" stroke={ink} strokeWidth="2" />
      <circle className="viz-pop" style={{ animationDelay: '.3s' }} cx="215" cy="90" r="62" fill="none" stroke={ink} strokeWidth="2" strokeDasharray="5 5" />
      <line className="viz-draw" x1="160" y1="20" x2="160" y2="160" stroke={C.red} strokeWidth="3" />
      <T x="105" y="86">mine</T><T x="105" y="104" s={11} c={C.inkSoft}>I can act</T>
      <T x="215" y="86">theirs</T><T x="215" y="104" s={11} c={C.inkSoft}>I let go</T>
    </svg>
  ),
  // the data engineering lifecycle, with its undercurrents
  lifecycle: (
    <svg viewBox="0 0 320 180" className="viz">
      {['Generate', 'Ingest', 'Transform', 'Serve'].map((t, k) => (
        <g key={t} className="viz-pop" style={{ animationDelay: `${k * 0.2}s` }}>
          <rect x={8 + k * 78} y="40" width="66" height="44" rx="8" fill={k === 3 ? C.gold : C.card} stroke={ink} strokeWidth="1.5" />
          <T x={41 + k * 78} y="66" s={11}>{t}</T>
          {k < 3 && <path d={`M${76 + k * 78} 62 h8`} stroke={ink} strokeWidth="1.5" markerEnd="url(#ar)" />}
        </g>
      ))}
      <defs><marker id="ar" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0 0 L6 3 L0 6 Z" fill={ink} /></marker></defs>
      <path className="viz-draw" d="M8 120 H312" stroke={C.red} strokeWidth="2" strokeDasharray="4 4" />
      <T x="160" y="144" s={11} c={C.inkSoft}>security · data management · orchestration</T>
    </svg>
  ),
  // the people who shape us, around one person
  friends: (
    <svg viewBox="0 0 320 180" className="viz">
      {[[160, 90, 26, true], [90, 60, 18], [230, 58, 18], [80, 128, 16], [240, 126, 16], [160, 28, 14], [160, 156, 14]].map(([x, y, r, me], k) => (
        <g key={k}>
          {!me && <line className="viz-draw" x1="160" y1="90" x2={x} y2={y} stroke={ink} strokeWidth="1.2" />}
          <circle className="viz-pop" style={{ animationDelay: `${k * 0.12}s` }} cx={x} cy={y} r={r} fill={me ? C.gold : C.card} stroke={ink} strokeWidth="1.5" />
        </g>
      ))}
      <T x="160" y="94" s={11}>me</T>
    </svg>
  ),
  // circle of influence inside the circle of concern
  circles: (
    <svg viewBox="0 0 320 180" className="viz">
      <circle className="viz-pop" cx="160" cy="90" r="80" fill="none" stroke={ink} strokeWidth="2" strokeDasharray="5 5" />
      <circle className="viz-grow" cx="160" cy="90" r="44" fill={C.gold} fillOpacity=".45" stroke={ink} strokeWidth="2" />
      <T x="160" y="94">influence</T>
      <T x="160" y="30" s={11} c={C.inkSoft}>concern</T>
    </svg>
  ),
  // three kinds of conversation: match the one the other person is having
  conversations: (
    <svg viewBox="0 0 320 180" className="viz">
      {[['What is this', 'really about?'], ['How do', 'we feel?'], ['Who', 'are we?']].map(([a, b], k) => (
        <g key={k} className="viz-pop" style={{ animationDelay: `${k * 0.25}s` }}>
          <path d={`M${14 + k * 102} 40 h88 a10 10 0 0 1 10 10 v46 a10 10 0 0 1 -10 10 h-56 l-14 16 v-16 h-18 a10 10 0 0 1 -10 -10 v-46 a10 10 0 0 1 10 -10 z`}
            fill={k === 1 ? C.gold : C.card} stroke={ink} strokeWidth="1.5" />
          <T x={62 + k * 102} y="70" s={11}>{a}</T><T x={62 + k * 102} y="86" s={11}>{b}</T>
        </g>
      ))}
      <T x="160" y="150" s={11} c={C.inkSoft}>practical · emotional · social</T>
    </svg>
  ),
  // still reading: a bookmark partway through
  reading: (
    <svg viewBox="0 0 320 180" className="viz">
      <path d="M40 40 Q100 24 160 44 Q220 24 280 40 V150 Q220 134 160 154 Q100 134 40 150 Z" fill={C.card} stroke={ink} strokeWidth="2" />
      <line x1="160" y1="44" x2="160" y2="154" stroke={ink} strokeWidth="1.5" />
      <path className="viz-grow" d="M200 30 V96 l12 -10 l12 10 V30 Z" fill={C.red} stroke={ink} strokeWidth="1.5" />
      <T x="100" y="100" s={11} c={C.inkSoft}>bookmark in</T>
    </svg>
  ),
  // two systems: fast and automatic, slow and deliberate
  systems: (
    <svg viewBox="0 0 320 180" className="viz">
      <T x="20" y="52" a="start">System 1</T><T x="20" y="68" a="start" s={10} c={C.inkSoft}>fast · automatic</T>
      <path className="viz-draw" d="M120 50 L300 50" stroke={C.red} strokeWidth="3" markerEnd="url(#ar2)" />
      <T x="20" y="122" a="start">System 2</T><T x="20" y="138" a="start" s={10} c={C.inkSoft}>slow · deliberate</T>
      <path className="viz-draw slow" d="M120 124 q15 -18 30 0 t30 0 t30 0 t30 0 t30 0 L300 124" fill="none" stroke={ink} strokeWidth="2.5" markerEnd="url(#ar2)" />
      <defs><marker id="ar2" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 Z" fill={ink} /></marker></defs>
    </svg>
  ),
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
      <div className="bn">
        <button ref={btn} type="button" className="bn-x" onClick={close} aria-label="Close note">✕</button>
        <div className="bn-cover"><Cover b={b} i={i} h={260} /></div>
        <div className="bn-body">
          <span style={{ fontFamily: F.label, fontSize: 11, fontWeight: 600, letterSpacing: '0.18em', textTransform: 'uppercase', color: C.muted }}>
            {b.now ? 'Reading now' : 'The idea I kept'} · {b.author}
          </span>
          <h3 style={{ margin: '8px 0 0', fontFamily: F.display, fontWeight: 400, fontSize: 'clamp(26px, 3.4vw, 36px)', lineHeight: 1.05, color: C.ink }}>{b.title}</h3>
          <div style={{ marginTop: 18 }} aria-hidden="true">{VIZ[b.viz]}</div>
          <p style={{ margin: '16px 0 0', fontFamily: F.hand, fontSize: 22, lineHeight: 1.35, color: C.ink }}>{b.insight}</p>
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
.bn { position: relative; display: flex; flex-wrap: wrap; gap: 28px; align-items: flex-start; max-width: 760px; width: 100%; max-height: calc(100vh - 40px); overflow-y: auto;
  background: ${C.card}; border: 2px solid ${C.ink}; border-radius: 14px; padding: clamp(20px, 4vw, 36px); box-shadow: 10px 10px 0 ${C.red}; animation: bnIn .45s cubic-bezier(.2,.8,.2,1) both; }
.bn-cover { flex: 0 0 auto; border-radius: 3px 6px 6px 3px; overflow: hidden; box-shadow: inset 5px 0 0 rgba(0,0,0,.25), 0 14px 26px rgba(15,32,56,.25); }
.bn-body { flex: 1 1 300px; min-width: 0; }
.bn-x { position: absolute; top: 10px; right: 10px; width: 44px; height: 44px; border-radius: 50%; border: 1.5px solid ${C.ink}; background: ${C.card}; color: ${C.ink}; cursor: pointer; }
.viz { width: 100%; max-width: 420px; display: block; background: ${C.paper}; border-radius: 10px; border: 1.5px solid ${C.glass}; }
.viz-draw { stroke-dasharray: 600; stroke-dashoffset: 600; animation: vizDraw 1.6s ease .2s forwards; }
.viz-draw.slow { animation-duration: 3.2s; }
.viz-pop { transform-box: fill-box; transform-origin: center; animation: vizPop .5s cubic-bezier(.2,.9,.3,1.3) both; }
.viz-grow { transform-box: fill-box; transform-origin: center top; animation: vizGrow .8s ease .3s both; }
@keyframes vizDraw { to { stroke-dashoffset: 0; } }
@keyframes vizPop { from { scale: 0; opacity: 0; } to { scale: 1; opacity: 1; } }
@keyframes vizGrow { from { scale: 1 0; } to { scale: 1 1; } }
@keyframes bnIn { from { opacity: 0; translate: 0 24px; scale: .97; } to { opacity: 1; translate: 0 0; scale: 1; } }
@media (max-width: 560px) { .bn-cover { display: none; } }
@media (prefers-reduced-motion: reduce) {
  .viz-draw, .viz-pop, .viz-grow, .bn { animation: none; stroke-dashoffset: 0; }
  .ns-book { transition: none; }
}
`;
