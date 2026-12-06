import React, { useCallback, useEffect, useRef, useState } from 'react';
import { C, F, R } from '../theme';
import { DARKROOM as D } from '../data';
import { SectionLabel, BigTitle, BackLink } from './ui';
import { note } from '../track';

/* The darkroom (#/darkroom): every photo, grouped in rolls, laid out loose like prints on a table.
   Photos "develop" in when they scroll into view. Click any frame for the lightbox (arrows, Esc, swipe). */

/* Lay a roll out like prints on a table, with no hand placement: rows of up to three prints on a 12-column grid.
   Wide prints take 6 columns, tall ones 4, square ones 5. A print alone in its row gets 2 more. Leftover room
   becomes a gap between prints and a shift to the right or middle, and prints drop by different amounts. */
const span = (p) => { const r = p.w / p.h; return r > 1.15 ? 6 : r < 0.87 ? 4 : 5; };
const DROPS = [0, 110, 40, 150];
const layout = (photos) => {
  const rows = [];
  let row = [];
  photos.forEach((p) => {
    const s = span(p);
    if (row.length === 3 || row.reduce((a, x) => a + x.s, 0) + s > 12) { rows.push(row); row = []; }
    row.push({ p, s });
  });
  if (row.length) rows.push(row);
  let k = 0;
  return rows.flatMap((r, ri) => {
    if (r.length === 1) r[0].s += 2;
    let free = 12 - r.reduce((a, x) => a + x.s, 0);
    const gap = r.length > 1 && free >= r.length - 1 ? 1 : 0;
    free -= gap * (r.length - 1);
    let col = 1 + [0, free, Math.floor(free / 2)][ri % 3];
    return r.map((x) => {
      const at = [col, x.s, r.length > 1 ? DROPS[(k++ + ri) % DROPS.length] : 0];
      col += x.s + gap;
      return { ...x.p, at };
    });
  });
};

const ROLLS = D.rolls.map((r) => ({ ...r, photos: layout(r.photos) }));
const ALL = ROLLS.flatMap((r) => r.photos.map((p) => ({ ...p, roll: r.title })));
const indexOf = (src) => ALL.findIndex((p) => p.src === src);
const pad = (n) => String(n).padStart(2, '0');

/* fade a frame from safelight-red to full color the first time it is seen */
const useDeveloped = () => {
  const ref = useRef(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    if (!ref.current) return undefined;
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setOn(true); obs.disconnect(); } }, { threshold: 0.25 });
    obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return [ref, on];
};

const Frame = ({ p, k, mobileCol, onOpen }) => {
  const [ref, developed] = useDeveloped();
  const [col, span, push] = p.at;
  const i = indexOf(p.src);
  return (
    <figure ref={ref} className={`dr-item${developed ? ' developed' : ''}`} style={{
      '--col': `${col} / span ${span}`, '--mcol': mobileCol, '--mt': push,
    }}>
      <button type="button" className={`dr-print${p.film ? ' film' : ''}`} onClick={() => onOpen(i)}
        aria-label={`Open photo: ${p.caption}, ${p.place}`}
        style={{ transform: `rotate(${p.film ? [-1.2, 0.9, -0.6, 1.1][k % 4] : 0}deg)` }}>
        <span className="dr-img" style={{ aspectRatio: `${p.w} / ${p.h}`, background: p.tone, borderRadius: p.film ? 2 : R.xs }}>
          <img src={p.src} alt={`${p.caption}, ${p.place}`} loading="lazy" decoding="async" width={p.w} height={p.h} />
        </span>
        {p.film && <span className="dr-edge" aria-hidden="true"><span>FUJIFILM 400</span><span>▸ {pad(i + 1)}A</span></span>}
      </button>
      <figcaption className="dr-cap">
        <span style={{ fontFamily: F.mono, fontSize: 12, color: C.red, letterSpacing: '0.06em' }}>№ {pad(i + 1)}</span>
        <span style={{ fontFamily: F.body, fontStyle: 'italic', fontSize: 17, color: C.paper }}>{p.caption}</span>
        <span style={{ fontFamily: F.label, fontSize: 10, fontWeight: 600, letterSpacing: '0.16em', textTransform: 'uppercase', color: C.dust }}>{p.place}</span>
      </figcaption>
    </figure>
  );
};

/* phones: landscapes run edge to edge, portraits step left and right */
const mobileCols = (photos) => {
  let side = 0;
  return photos.map((p) => {
    if (p.w > p.h) return '1 / -1';
    side += 1;
    return side % 2 ? '1 / span 5' : '2 / span 5';
  });
};

const Prints = ({ r, onOpen }) => {
  const cols = mobileCols(r.photos);
  return (
    <div className="dr-grid">
      {r.photos.map((p, k) => <Frame key={p.src} p={p} k={k} mobileCol={cols[k]} onOpen={onOpen} />)}
    </div>
  );
};

const Roll = ({ r, onOpen }) => {
  return (
    <section id={`dr-${r.id}`} aria-labelledby={`roll-${r.id}`} style={{ scrollMarginTop: 80, marginTop: 'clamp(96px, 12vw, 160px)' }}>
      <header style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'flex-end', gap: '12px 40px' }}>
        <span aria-hidden="true" className="dr-num">{r.n}</span>
        <div style={{ flex: '1 1 320px', maxWidth: 620, paddingBottom: 'clamp(6px, 1.4vw, 18px)' }}>
          <span style={{ fontFamily: F.label, fontSize: 11, fontWeight: 600, letterSpacing: '0.2em', color: C.red }}>ROLL {r.n}</span>
          <h3 id={`roll-${r.id}`} style={{ margin: '8px 0 0', fontFamily: F.display, fontWeight: 400, fontSize: 'clamp(34px, 4.6vw, 56px)', lineHeight: 1, color: C.paper }}>{r.title}</h3>
          <p style={{ margin: '14px 0 0', fontFamily: F.body, fontSize: 19, lineHeight: 1.55, color: C.glass }}>{r.note}</p>
        </div>
      </header>
      <Prints r={r} onOpen={onOpen} />
    </section>
  );
};

/* the index: one long strip of film with every frame on it */
const ContactStrip = ({ onOpen }) => (
  <nav aria-label="All photos" className="dr-strip">
    <div className="dr-strip-row">
      {ALL.map((p, i) => (
        <button key={p.src} type="button" onClick={() => onOpen(i)} aria-label={`Open photo ${i + 1}: ${p.caption}`} className="dr-thumb">
          <img src={p.src} alt="" loading="lazy" decoding="async" style={{ background: p.tone }} />
          <span aria-hidden="true">{pad(i + 1)}</span>
        </button>
      ))}
    </div>
  </nav>
);

const Lightbox = ({ at, setAt, close }) => {
  const p = ALL[at];
  const closeBtn = useRef(null);
  const start = useRef(null);
  const go = useCallback((d) => setAt((x) => (x + d + ALL.length) % ALL.length), [setAt]);

  useEffect(() => {
    const prevFocus = document.activeElement;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeBtn.current?.focus();
    return () => { document.body.style.overflow = prevOverflow; prevFocus?.focus?.(); };
  }, []);

  useEffect(() => {
    const k = (e) => {
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowRight') go(1);
      if (e.key === 'ArrowLeft') go(-1);
    };
    window.addEventListener('keydown', k);
    return () => window.removeEventListener('keydown', k);
  }, [go, close]);

  // keep the neighbours warm so arrows feel instant
  useEffect(() => { [1, -1].forEach((d) => { const img = new Image(); img.src = ALL[(at + d + ALL.length) % ALL.length].src; }); }, [at]);

  const arrow = (d, label) => (
    <button type="button" className="dr-lb-btn" onClick={() => go(d)} aria-label={label}>
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        {d > 0 ? <path d="M4 12h15M13 6l6 6-6 6" /> : <path d="M20 12H5M11 6l-6 6 6 6" />}
      </svg>
    </button>
  );

  return (
    <div role="dialog" aria-modal="true" aria-label={`${p.caption}, ${p.place}`} className="dr-lb"
      onClick={(e) => { if (e.target === e.currentTarget) close(); }}
      onPointerDown={(e) => { start.current = e.clientX; }}
      onPointerUp={(e) => { if (start.current == null) return; const dx = e.clientX - start.current; start.current = null; if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1); }}>
      <div className="dr-lb-top">
        <span style={{ fontFamily: F.mono, fontSize: 13, color: C.dust }}>{p.roll}</span>
        <button ref={closeBtn} type="button" className="dr-lb-btn" onClick={close} aria-label="Close">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
        </button>
      </div>
      <figure key={p.src} className="dr-lb-fig pop" style={{ margin: 0 }}>
        <img src={p.src} alt={`${p.caption}, ${p.place}`} className={p.film ? 'film' : ''} draggable="false" />
        <figcaption style={{ marginTop: 16, display: 'flex', flexWrap: 'wrap', alignItems: 'baseline', justifyContent: 'center', gap: '4px 14px', textAlign: 'center' }}>
          <span style={{ fontFamily: F.hand, fontSize: 22, color: C.paper }}>{p.caption}</span>
          <span style={{ fontFamily: F.label, fontSize: 11, fontWeight: 600, letterSpacing: '0.16em', textTransform: 'uppercase', color: C.dust }}>{p.place}{p.film ? ' · on film' : ''}</span>
        </figcaption>
      </figure>
      <div className="dr-lb-nav">{arrow(-1, 'Previous photo')}{arrow(1, 'Next photo')}</div>
    </div>
  );
};

/* A charm's peek into its roll: a fan of the first few prints, a line, and the way in */
/* 04 · About on the home page: the darkroom, one roll at a time. The contact strip shows every frame,
   the roll numbers switch rolls, and each roll's prints develop in again when it is picked. */
/* a roll hung up to dry: prints clipped to a wire, scrolled or dragged sideways. Each sways a little,
   and develops from safelight red the first time it slides into view */
const Hung = ({ p, k, root, onOpen }) => {
  const ref = useRef(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    if (!ref.current) return undefined;
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setOn(true); obs.disconnect(); } }, { root: root.current, threshold: 0.4 });
    obs.observe(ref.current);
    return () => obs.disconnect();
  }, [root]);
  const i = indexOf(p.src);
  return (
    <figure ref={ref} className={`dl-item${on ? ' developed' : ''}`} style={{ '--drop': `${[0, 34, 12, 46][k % 4]}px`, '--sway': `${5 + (k % 3)}s`, '--r': `${[-1.6, 1.2, -0.6, 1.8][k % 4]}deg` }}>
      <span className="dl-pin" aria-hidden="true" />
      <button type="button" className={`dl-print${p.film ? ' film' : ''}`} onClick={() => onOpen(i)} aria-label={`Open photo: ${p.caption}, ${p.place}`}>
        <span className="dr-img" style={{ aspectRatio: `${p.w} / ${p.h}`, background: p.tone }}>
          <img src={p.src} alt={`${p.caption}, ${p.place}`} loading="lazy" decoding="async" draggable="false" />
        </span>
      </button>
      <figcaption className="dl-cap">
        <span style={{ fontFamily: F.mono, fontSize: 11, color: C.red }}>№ {pad(i + 1)}</span>
        <span style={{ fontFamily: F.body, fontStyle: 'italic', fontSize: 15, color: C.paper }}>{p.caption}</span>
      </figcaption>
    </figure>
  );
};

const DryingLine = ({ r, onOpen }) => {
  const box = useRef(null);
  const drag = useRef(null);
  const moved = useRef(false);
  const nudge = (d) => box.current?.scrollBy({ left: d * box.current.clientWidth * 0.7, behavior: 'smooth' });
  // mouse users can grab the line and pull it; touch already scrolls natively
  const down = (e) => { if (e.pointerType !== 'mouse') return; drag.current = { x: e.clientX, left: box.current.scrollLeft }; moved.current = false; };
  const move = (e) => {
    if (!drag.current) return;
    const dx = e.clientX - drag.current.x;
    if (Math.abs(dx) > 4) moved.current = true;
    box.current.scrollLeft = drag.current.left - dx;
  };
  const up = () => { drag.current = null; };
  return (
    <div style={{ position: 'relative', marginTop: 26 }}>
      <div ref={box} className="dl" tabIndex={0} aria-label={`${r.title}: photos on a drying line. Scroll sideways`}
        onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerLeave={up}
        onClickCapture={(e) => { if (moved.current) { e.stopPropagation(); e.preventDefault(); moved.current = false; } }}>
        {r.photos.map((p, k) => <Hung key={p.src} p={p} k={k} root={box} onOpen={onOpen} />)}
        <a href={`#/darkroom/${r.id}`} className="dl-end">{D.open} →</a>
      </div>
      <div className="dl-arrows">
        <button type="button" className="dr-lb-btn" onClick={() => nudge(-1)} aria-label="Slide the line back">←</button>
        <button type="button" className="dr-lb-btn" onClick={() => nudge(1)} aria-label="Slide the line forward">→</button>
      </div>
    </div>
  );
};

export const FilmSection = ({ label, title, children }) => {
  const [open, setOpen] = useState(null);
  const [roll, setRoll] = useState(ROLLS[0].id);
  const r = ROLLS.find((x) => x.id === roll);
  const close = useCallback(() => setOpen(null), []);
  const pick = (id) => { setRoll(id); note(`roll-${id}`, `Roll: ${ROLLS.find((x) => x.id === id).title}`); };

  return (
    <section id="about" className="dr" style={{ position: 'relative', background: C.film, color: C.paper, padding: '110px 24px 120px' }}>
      <div aria-hidden="true" className="dr-safelight" />
      <div style={{ position: 'relative', maxWidth: 1320, margin: '0 auto' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'flex-end', justifyContent: 'space-between', gap: '16px 48px' }}>
          <div>
            <SectionLabel n="04" light>{label}</SectionLabel>
            <BigTitle style={{ color: C.paper }}>{title}</BigTitle>
          </div>
          <p style={{ margin: 0, fontFamily: F.label, fontSize: 11, fontWeight: 600, letterSpacing: '0.18em', textTransform: 'uppercase', color: C.dust }}>{D.hint}</p>
        </div>

        <div role="group" aria-label="Rolls" className="dr-tabs">
          {ROLLS.map((x) => (
            <button key={x.id} type="button" aria-pressed={x.id === roll} onClick={() => pick(x.id)} className="dr-tab">
              <span className="dr-tab-n">{x.n}</span>
              <span className="dr-tab-t">{x.title}</span>
            </button>
          ))}
        </div>

        <p style={{ margin: '22px 0 0', fontFamily: F.body, fontStyle: 'italic', fontSize: 'clamp(18px, 2vw, 22px)', color: C.glass }}>{r.note}</p>
        <DryingLine key={r.id} r={r} onOpen={setOpen} />

        {children}
      </div>
      {open != null && <Lightbox at={open} setAt={setOpen} close={close} />}
    </section>
  );
};

export const RollPeek = ({ c }) => {
  const r = D.rolls.find((x) => x.id === c.roll);
  if (!r) return null;
  const picks = (r.peek || r.photos.slice(0, 4).map((p) => p.src));
  const mid = (picks.length - 1) / 2;
  const href = `#/darkroom/${r.id}`;
  return (
    <div className="dr-peek">
      <a href={href} tabIndex={-1} aria-hidden="true" className="dr-fan light">
        {picks.map((src, i) => (
          <span key={src} className="dr-fan-print" style={{ '--o': i - mid, '--d': `${i * 140}ms`, zIndex: 10 - Math.abs(Math.round(i - mid)) }}>
            <img src={src} alt="" />
          </span>
        ))}
      </a>
      <div style={{ flex: '0 1 340px', display: 'flex', flexDirection: 'column', gap: 14 }}>
        <span style={{ fontFamily: F.label, fontSize: 11, fontWeight: 600, letterSpacing: '0.2em', color: C.red, textTransform: 'uppercase' }}>Roll {r.n} · {r.title}</span>
        <p style={{ margin: 0, fontFamily: F.body, fontStyle: 'italic', fontSize: 'clamp(22px, 2.6vw, 28px)', lineHeight: 1.35 }}>{c.text}</p>
        <a href={href} className="arrow-link" style={{ alignSelf: 'flex-start', display: 'inline-flex', alignItems: 'center', gap: 14, minHeight: 44, borderBottom: '1.5px solid currentColor', textDecoration: 'none', color: C.ink, fontFamily: F.label, fontSize: 12, fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase' }}>
          {D.open}
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M4 12h15M13 6l6 6-6 6" /></svg>
        </a>
      </div>
    </div>
  );
};

export const Darkroom = ({ roll }) => {
  const [open, setOpen] = useState(null);
  useEffect(() => { note('darkroom', 'Visited the darkroom'); }, []);
  // "#/darkroom/mountain" lands on that roll (after the router's jump to the top)
  useEffect(() => {
    if (!roll) return undefined;
    const t = setTimeout(() => document.getElementById(`dr-${roll}`)?.scrollIntoView({ block: 'start' }), 80);
    return () => clearTimeout(t);
  }, [roll]);
  const close = useCallback(() => setOpen(null), []);

  return (
    <section id="darkroom" className="dr" style={{ position: 'relative', background: C.film, color: C.paper, padding: '40px 24px 140px' }}>
      <div aria-hidden="true" className="dr-safelight" />
      <div style={{ position: 'relative', maxWidth: 1320, margin: '0 auto' }}>
        <BackLink href="#about" light>{D.back}</BackLink>
        <div style={{ marginTop: 36, display: 'flex', flexWrap: 'wrap', alignItems: 'flex-end', justifyContent: 'space-between', gap: '24px 48px' }}>
          <div>
            <SectionLabel n="04" light>{D.label}</SectionLabel>
            <BigTitle style={{ color: C.paper }}>{D.title}</BigTitle>
          </div>
          <div style={{ flex: '0 1 440px' }}>
            <p style={{ margin: 0, fontFamily: F.body, fontSize: 20, lineHeight: 1.55, color: C.glass }}>{D.intro}</p>
            <p style={{ margin: '12px 0 0', fontFamily: F.label, fontSize: 11, fontWeight: 600, letterSpacing: '0.18em', textTransform: 'uppercase', color: C.dust }}>{D.hint}</p>
          </div>
        </div>

        <ContactStrip onOpen={setOpen} />

        {ROLLS.map((r) => <Roll key={r.id} r={r} onOpen={setOpen} />)}

        <p style={{ marginTop: 140, textAlign: 'center', fontFamily: F.hand, fontSize: 24, color: C.dust }}>More rolls in the drying rack.</p>
      </div>
      {open != null && <Lightbox at={open} setAt={setOpen} close={close} />}
    </section>
  );
};

export const DARKROOM_CSS = `
.dr-safelight { position: absolute; inset: 0; pointer-events: none;
  background: radial-gradient(60% 420px at 85% 0, rgba(200,66,59,.22), transparent 70%), radial-gradient(40% 300px at 0 30%, rgba(200,66,59,.08), transparent 70%); }

/* the big outlined roll number */
.dr-num { font-family: ${F.display}; font-size: clamp(110px, 16vw, 220px); line-height: .8; color: transparent;
  -webkit-text-stroke: 1.5px rgba(238,240,238,.35); letter-spacing: -0.04em; }

/* loose 12-column table: each print picks its column, width and how far it drops */
.dr-grid { margin-top: clamp(40px, 6vw, 72px); display: grid; grid-template-columns: repeat(12, 1fr); column-gap: clamp(16px, 2.4vw, 36px); row-gap: clamp(48px, 6vw, 88px); align-items: start; }
.dr-item { grid-column: var(--col); margin: 0; margin-top: calc(var(--mt) * 1px); transition: filter .5s ease, opacity .5s ease; }
.dr-grid:has(.dr-print:hover) .dr-item:not(:has(.dr-print:hover)) { filter: brightness(.45) saturate(.6); }

.dr-print { display: block; width: 100%; padding: 0; border: 0; background: none; cursor: zoom-in; color: inherit; position: relative;
  transition: translate .45s cubic-bezier(.2,.7,.2,1), rotate .45s; }
.dr-print:hover, .dr-print:focus-visible { translate: 0 -8px; rotate: 0deg; }
.dr-img { display: block; width: 100%; overflow: hidden; box-shadow: 0 24px 50px rgba(0,0,0,.45); }
.dr-img img { width: 100%; height: 100%; object-fit: cover; display: block;
  filter: brightness(.18) sepia(1) saturate(3) hue-rotate(-28deg); opacity: .55; scale: 1.04;
  transition: filter 2.4s ease, opacity 1.4s ease, scale 2.4s ease; }
.developed .dr-img img { filter: none; opacity: 1; scale: 1; }
.dr-print:hover .dr-img img { scale: 1.025; transition: scale .8s ease; }

/* film border: black frame, sprocket holes, orange edge print */
.dr-print.film { background: #15110E; padding: 22px 12px; border-radius: 4px; box-shadow: 0 24px 50px rgba(0,0,0,.5); }
.dr-print.film .dr-img { box-shadow: none; }
.dr-print.film::before, .dr-print.film::after { content: ''; position: absolute; left: 10px; right: 10px; height: 8px;
  background: repeating-linear-gradient(90deg, transparent 0 7px, rgba(238,240,238,.82) 7px 17px, transparent 17px 24px); border-radius: 2px; }
.dr-print.film::before { top: 7px; }
.dr-print.film::after { bottom: 7px; }
.dr-edge { position: absolute; left: 16px; right: 16px; bottom: -1px; transform: translateY(100%); display: flex; justify-content: space-between;
  font-family: ${F.mono}; font-size: 10px; letter-spacing: .14em; color: #E8892B; padding-top: 6px; }

.dr-cap { margin-top: 14px; display: flex; flex-wrap: wrap; align-items: baseline; gap: 4px 12px; }
.dr-print.film + .dr-cap { margin-top: 26px; }

/* contact strip */
.dr-strip { margin-top: clamp(48px, 6vw, 72px); overflow-x: auto; background: #15110E; border-radius: 6px; position: relative;
  scrollbar-width: thin; scrollbar-color: ${C.inkSoft} transparent; }
.dr-strip-row { display: flex; gap: 10px; padding: 22px 12px; width: max-content; position: relative; }
.dr-strip-row::before, .dr-strip-row::after { content: ''; position: absolute; left: 0; right: 0; height: 7px;
  background: repeating-linear-gradient(90deg, transparent 0 6px, rgba(238,240,238,.7) 6px 14px, transparent 14px 20px); }
.dr-strip-row::before { top: 7px; }
.dr-strip-row::after { bottom: 7px; }
.dr-thumb { position: relative; padding: 0; border: 0; background: none; cursor: pointer; height: 74px; flex-shrink: 0; }
.dr-thumb img { height: 100%; width: auto; display: block; border-radius: 2px; filter: grayscale(.85) brightness(.75); transition: filter .3s; }
.dr-thumb:hover img, .dr-thumb:focus-visible img { filter: none; }
.dr-thumb span { position: absolute; left: 4px; bottom: 2px; font-family: ${F.mono}; font-size: 9px; color: #E8892B; }

/* roll tabs on the home page */
.dr-tabs { margin-top: clamp(40px, 5vw, 56px); display: flex; flex-wrap: wrap; gap: 4px clamp(18px, 3vw, 40px); border-bottom: 1px solid rgba(238,240,238,.18); }
.dr-tab { display: inline-flex; align-items: baseline; gap: 10px; min-height: 48px; padding: 0 0 12px; border: 0; background: none; cursor: pointer;
  color: ${C.dust}; border-bottom: 2px solid transparent; margin-bottom: -1px; transition: color .25s, border-color .25s; }
.dr-tab:hover { color: ${C.paper}; }
.dr-tab[aria-pressed="true"] { color: ${C.paper}; border-bottom-color: ${C.red}; }
.dr-tab-n { font-family: ${F.mono}; font-size: 12px; color: #E8892B; }
.dr-tab-t { font-family: ${F.display}; font-size: clamp(20px, 2.2vw, 26px); }
@media (max-width: 760px) {
  .dr-tabs { flex-wrap: nowrap; overflow-x: auto; scrollbar-width: none; }
  .dr-tab { flex-shrink: 0; }
}

.dr-more { display: inline-flex; align-items: center; min-height: 44px; margin-top: 56px; color: ${C.gold}; text-decoration: none; border-bottom: 1.5px solid currentColor;
  font-family: ${F.label}; font-size: 12px; font-weight: 600; letter-spacing: .1em; text-transform: uppercase; }

/* the drying line */
.dl { --h: clamp(220px, 40vh, 340px); position: relative; display: flex; align-items: flex-start; gap: clamp(28px, 3.4vw, 48px); overflow-x: auto; overscroll-behavior-x: contain;
  padding: 18px 8px 26px; scroll-snap-type: x proximity; scrollbar-width: thin; scrollbar-color: ${C.inkSoft} transparent; cursor: grab; user-select: none;
  background: linear-gradient(rgba(238,240,238,.55), rgba(238,240,238,.55)) 0 22px / 100% 1.5px no-repeat local; }
.dl:active { cursor: grabbing; }
.dl-item { flex-shrink: 0; margin: 0; margin-top: var(--drop); scroll-snap-align: center; display: flex; flex-direction: column; align-items: center;
  transform-origin: 50% 0; rotate: var(--r); animation: dlSway var(--sway) ease-in-out infinite alternate; }
.dl-pin { width: 12px; height: 26px; margin-top: calc(-1 * var(--drop) - 10px); border-radius: 3px; background: linear-gradient(90deg, #C9A46A, #8E6A3B); box-shadow: 0 2px 4px rgba(0,0,0,.5); z-index: 1;
  position: relative; }
.dl-pin::after { content: ''; display: block; height: var(--drop); width: 1px; margin: 26px auto 0; background: rgba(238,240,238,.3); }
.dl-print { display: block; padding: 0; border: 0; background: none; cursor: zoom-in; margin-top: -8px; transition: translate .35s; }
.dl-print:hover, .dl-print:focus-visible { translate: 0 -6px; }
.dl-print .dr-img { height: var(--h); width: auto; }
.dl-print .dr-img img { height: 100%; width: auto; }
.dl-print.film { background: #15110E; padding: 16px 9px; border-radius: 3px; position: relative; }
.dl-print.film::before, .dl-print.film::after { content: ''; position: absolute; left: 8px; right: 8px; height: 6px;
  background: repeating-linear-gradient(90deg, transparent 0 5px, rgba(238,240,238,.82) 5px 12px, transparent 12px 17px); }
.dl-print.film::before { top: 5px; }
.dl-print.film::after { bottom: 5px; }
.dl-cap { margin-top: 10px; display: flex; gap: 8px; align-items: baseline; max-width: 100%; }
.dl-end { flex-shrink: 0; align-self: center; display: flex; align-items: center; justify-content: center; width: 170px; height: 170px; border-radius: 50%;
  border: 1.5px dashed rgba(237,190,92,.6); color: ${C.gold}; text-decoration: none; font-family: ${F.label}; font-size: 12px; font-weight: 600; letter-spacing: .1em; text-transform: uppercase; text-align: center; padding: 18px; }
.dl-arrows { display: flex; justify-content: flex-end; gap: 10px; margin-top: 6px; }
@keyframes dlSway { from { rotate: calc(var(--r) - .8deg); } to { rotate: calc(var(--r) + .8deg); } }

/* lightbox */
.dr-lb { position: fixed; inset: 0; z-index: 200; background: ${C.film}; display: flex; flex-direction: column; align-items: center; justify-content: center;
  padding: 64px 20px 84px; touch-action: pan-y; }
.dr-lb-top { position: absolute; top: 0; left: 0; right: 0; display: flex; align-items: center; justify-content: space-between; padding: 12px 16px 0 24px; }
.dr-lb-fig { display: flex; flex-direction: column; align-items: center; max-width: 100%; }
.dr-lb-fig img { max-width: min(92vw, 1400px); max-height: calc(100vh - 210px); object-fit: contain; border-radius: ${R.xs}px; user-select: none; box-shadow: 0 30px 80px rgba(0,0,0,.6); }
.dr-lb-fig img.film { border: 14px solid #15110E; border-radius: 4px; }
.dr-lb-nav { position: absolute; bottom: 20px; left: 0; right: 0; display: flex; justify-content: center; gap: 16px; }
.dr-lb-btn { width: 48px; height: 48px; border-radius: 50%; border: 1.5px solid rgba(238,240,238,.4); background: transparent; color: ${C.paper};
  display: inline-flex; align-items: center; justify-content: center; cursor: pointer; transition: background .2s, color .2s; }
.dr-lb-btn:hover { background: ${C.gold}; color: ${C.ink}; border-color: ${C.gold}; }

/* teaser on the keychain rack (About): a fan of prints that spreads on hover */
.dr-teaser { position: relative; overflow: hidden; display: flex; flex-wrap: wrap; align-items: center; justify-content: center; gap: 28px 56px;
  max-width: 1040px; margin: 0 auto; padding: clamp(36px, 5vw, 56px) clamp(20px, 4vw, 56px); border-radius: ${R.lg}px; border: 2px solid ${C.ink};
  background: ${C.film}; color: ${C.paper}; text-decoration: none; box-shadow: 8px 8px 0 ${C.red}; transition: box-shadow .3s, translate .3s; }
.dr-teaser:hover, .dr-teaser:focus-visible { translate: -2px -2px; box-shadow: 12px 12px 0 ${C.red}; }
.dr-fan { position: relative; flex: 1 1 380px; max-width: 520px; height: clamp(200px, 26vw, 260px); }
.dr-fan-print { --w: clamp(96px, 12vw, 150px); position: absolute; left: 50%; top: 50%; width: var(--w); aspect-ratio: 4 / 5; margin: calc(var(--w) * -0.625) 0 0 calc(var(--w) / -2);
  padding: 6px 6px 18px; background: ${C.card}; border-radius: 4px; box-shadow: 0 14px 30px rgba(0,0,0,.5);
  transform: translateX(calc(var(--o) * var(--w) * .32)) translateY(calc(var(--o) * var(--o) * 5px)) rotate(calc(var(--o) * 7deg));
  transition: transform .6s cubic-bezier(.2,.8,.2,1); }
.dr-fan-print img { width: 100%; height: 100%; object-fit: cover; display: block; border-radius: 2px; animation: drDevelop 2.2s ease var(--d) both; }
/* the peek a charm opens: same fan, on the light rack */
.dr-peek { display: flex; flex-wrap: wrap; align-items: center; justify-content: center; gap: 24px 56px; max-width: 1000px; margin: 0 auto; }
.dr-fan.light { display: block; cursor: pointer; }
.dr-fan.light .dr-fan-print { border: 1.5px solid ${C.ink}; box-shadow: 0 10px 22px rgba(15,32,56,.2); }
@media (hover: hover) {
  .dr-peek:hover .dr-fan-print,
  .dr-teaser:hover .dr-fan-print, .dr-teaser:focus-visible .dr-fan-print {
    transform: translateX(calc(var(--o) * var(--w) * .72)) translateY(calc(var(--o) * var(--o) * 8px - 10px)) rotate(calc(var(--o) * 4deg)); }
}
.dr-teaser-text { position: relative; flex: 0 1 300px; display: flex; flex-direction: column; gap: 14px; }
.dr-teaser-cta { align-self: flex-start; display: inline-flex; align-items: center; gap: 14px; min-height: 44px; padding: 0 20px; border-radius: 999px;
  background: ${C.gold}; color: ${C.ink}; border: 1.5px solid ${C.ink}; font-family: ${F.label}; font-size: 12px; font-weight: 600; letter-spacing: .08em; text-transform: uppercase; }
.dr-teaser-cta svg { transition: translate .25s; }
.dr-teaser:hover .dr-teaser-cta svg { translate: 4px 0; }
@keyframes drDevelop { from { filter: brightness(.15) sepia(1) saturate(3) hue-rotate(-28deg); opacity: .5; } to { filter: none; opacity: 1; } }

@media (max-width: 760px) {
  .dr-grid { grid-template-columns: repeat(6, 1fr); row-gap: 48px; }
  .dr-item { grid-column: var(--mcol); margin-top: 0; }
  .dr-grid:has(.dr-print:hover) .dr-item:not(:has(.dr-print:hover)) { filter: none; }
}
@media (prefers-reduced-motion: reduce) {
  .dr-img img { filter: none; opacity: 1; scale: 1; transition: none; }
  .dr-print, .dr-item, .dr-fan-print { transition: none; }
  .dr-fan-print img { animation: none; }
  .dl-item { animation: none; }
}
`;
