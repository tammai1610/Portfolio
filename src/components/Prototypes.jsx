import React, { useCallback, useEffect, useRef, useState } from 'react';
import { C, F, R } from '../theme';
import { ABOUT, DARKROOM, SHELF } from '../data';
import { note } from '../track';
import { BackLink } from './ui';

/* Three prototypes for the About redesign, at #/proto/a, #/proto/b and #/proto/c.
   Not linked from the site. Book covers are typeset stand-ins until there are photos of the real copies. */

/* ---------- shared: one tagged list of every personal photo ---------- */
const name = (src) => src.split('/').pop().replace(/\.\w+$/, '');
const thumb = (src) => `/photos/thumbs/${name(src)}.jpg`;
const DISHES = [
  { src: '/photos/dish-1.jpeg', w: 2048, h: 1939, tone: '#A8865C', caption: 'Caramelized pork belly and eggs', place: 'Home' },
  { src: '/photos/dish-2.jpeg', w: 2048, h: 1536, tone: '#A89185', caption: 'Warm home meal', place: 'Home' },
  { src: '/photos/dish-3.jpeg', w: 1020, h: 1020, tone: '#96846A', caption: 'Grilled pork vermicelli', place: 'Home' },
  { src: '/photos/dish-4.jpeg', w: 1536, h: 2048, tone: '#9C7A5F', caption: 'Chocolate chip cookies', place: 'Home' },
  { src: '/photos/dish-5.jpeg', w: 1536, h: 2048, tone: '#A9998F', caption: 'Tiramisu on Memorial Day', place: 'Home' },
];
// a photo can carry several tags: a hike can be Mountain and Stillness, cooking can be Vietnam and Stillness
const TAGS = {
  'vietnam-ao-dai': ['vietnam'], 'kayak': ['still'], 'home-meal': ['vietnam', 'still'], 'home-bbq': ['vietnam'], 'home-fried-rice': ['vietnam'], 'home-tiramisu': ['vietnam'],
  'dish-1': ['vietnam', 'still'], 'dish-2': ['vietnam'], 'dish-3': ['vietnam'], 'dish-4': ['vietnam'], 'dish-5': ['vietnam'],
  'skyline-trail': ['mountain'], 'rainier-look': ['mountain', 'still'], 'rainier-lichen': ['mountain'], 'paradise-sunset': ['mountain', 'still'],
  'teton-barn': ['mountain'], 'cascade-canyon': ['mountain', 'still'], 'micron-hike': ['mountain'], 'bogus-basin': ['mountain'], 'canyon-falls': ['mountain'],
  'film-jenny-lake': ['mountain'], 'film-you-are-here': ['mountain'], 'film-shoshone': ['mountain'],
  'idaho-overlook': ['still', 'mountain'], 'park-bench': ['still'], 'idaho-dock': ['still'], 'home-shelf': ['books', 'still'],
};
const P = Object.fromEntries([...DARKROOM.rolls.flatMap((r) => r.photos), ...DISHES]
  .map((p) => [name(p.src), { ...p, id: name(p.src), tags: TAGS[name(p.src)] || [] }]));

const BOOK_TONES = [C.sage, '#A88878', '#7B96A6', C.dust, C.matcha, '#9B7D4A', C.red, '#2B4C8C'];
export const BOOKS = SHELF.books.map((b, i) => ({ ...b, id: `book-${i}`, tone: BOOK_TONES[i % BOOK_TONES.length], tags: ['books'] }));

const KEYS = ABOUT.keys;

const reduced = () => typeof window !== 'undefined' && !!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

/* a soft singing-bowl tone, only ever after a click */
const bell = () => {
  const A = window.AudioContext || window.webkitAudioContext;
  if (!A) return;
  const c = new A();
  [396, 792, 1188].forEach((f, i) => {
    const o = c.createOscillator();
    const g = c.createGain();
    o.type = 'sine';
    o.frequency.value = f;
    g.gain.setValueAtTime(0.0001, c.currentTime);
    g.gain.exponentialRampToValueAtTime(0.18 / (i + 1), c.currentTime + 0.03);
    g.gain.exponentialRampToValueAtTime(0.0001, c.currentTime + 4.5);
    o.connect(g).connect(c.destination);
    o.start();
    o.stop(c.currentTime + 4.6);
  });
};

/* full-screen viewer, opened in place */
const Lightbox = ({ list, at, setAt, close }) => {
  const p = list[at];
  const btn = useRef(null);
  const go = useCallback((d) => setAt((x) => (x + d + list.length) % list.length), [setAt, list.length]);
  useEffect(() => {
    const prev = document.activeElement;
    const o = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    btn.current?.focus();
    return () => { document.body.style.overflow = o; prev?.focus?.(); };
  }, []);
  useEffect(() => {
    const k = (e) => { if (e.key === 'Escape') close(); if (e.key === 'ArrowRight') go(1); if (e.key === 'ArrowLeft') go(-1); };
    window.addEventListener('keydown', k);
    return () => window.removeEventListener('keydown', k);
  }, [go, close]);
  return (
    <div role="dialog" aria-modal="true" aria-label={`${p.caption}, ${p.place}`} className="dr-lb" onClick={(e) => { if (e.target === e.currentTarget) close(); }}>
      <div className="dr-lb-top">
        <span style={{ fontFamily: F.mono, fontSize: 13, color: C.dust }}>{at + 1} / {list.length}</span>
        <button ref={btn} type="button" className="dr-lb-btn" onClick={close} aria-label="Close">✕</button>
      </div>
      <figure key={p.src} className="dr-lb-fig pop" style={{ margin: 0 }}>
        <img src={p.src} alt={`${p.caption}, ${p.place}`} />
        <figcaption style={{ marginTop: 14, textAlign: 'center' }}>
          <span style={{ fontFamily: F.hand, fontSize: 22, color: C.paper }}>{p.caption}</span>
          <span style={{ marginLeft: 12, fontFamily: F.label, fontSize: 11, fontWeight: 600, letterSpacing: '0.16em', textTransform: 'uppercase', color: C.dust }}>{p.place}</span>
        </figcaption>
      </figure>
      <div className="dr-lb-nav">
        <button type="button" className="dr-lb-btn" onClick={() => go(-1)} aria-label="Previous photo">←</button>
        <button type="button" className="dr-lb-btn" onClick={() => go(1)} aria-label="Next photo">→</button>
      </div>
    </div>
  );
};

/* a keychain made from a real photo: clear acrylic arch, brass ring, swings when pushed */
// wind: a token that swings every keychain in a wave. tap: a token that shows a pretend tap on this one
const PhotoCharm = ({ k, active, onPush, i, wind = 0, tap = 0 }) => {
  const [n, setN] = useState(0);
  const p = P[k.photo];
  const moved = n + wind + tap;
  return (
    <button type="button" className="pc" aria-pressed={active} onClick={() => { setN((x) => x + 1); onPush(); }}
      aria-label={`${k.label} keychain`}>
      {tap > 0 && <span key={`t${tap}`} className="pc-tap" aria-hidden="true" />}
      <span key={`${n}-${wind}-${tap}`} className={moved && !reduced() ? 'pc-swing' : ''}
        style={{ '--dir': i % 2 ? -1 : 1, animationDelay: wind && !n && !tap ? `${i * 140}ms` : '0ms' }}>
        <svg width="28" height="40" viewBox="0 0 28 40" aria-hidden="true" style={{ display: 'block', margin: '0 auto' }}>
          <circle cx="14" cy="9" r="7.5" fill="none" stroke={C.brass} strokeWidth="3" />
          <path d="M14 17 V40" stroke={C.brass} strokeWidth="2.5" />
        </svg>
        <span className="pc-acrylic">
          <img src={thumb(p.src)} alt="" loading="lazy" style={{ background: p.tone }} />
        </span>
      </span>
      <span className="pc-label" style={{ background: active ? C.gold : 'transparent' }}>{k.label}</span>
    </button>
  );
};

const Rack = ({ active, onPush, wind, tap = {} }) => (
  <div>
    <div style={{ height: 20, borderRadius: R.pill, border: `2.5px solid ${C.ink}`, background: `linear-gradient(180deg, #B8844F, ${C.oak} 60%, ${C.oakDark})`, boxShadow: `0 4px 0 ${C.ink}` }} />
    <div style={{ display: 'flex', justifyContent: 'space-around', gap: 6, marginTop: -4 }}>
      {KEYS.map((k, i) => <PhotoCharm key={k.id} k={k} i={i} active={active === k.id} onPush={() => onPush(k.id)} wind={wind} tap={tap[k.id] || 0} />)}
    </div>
  </div>
);

/* a book frame: a cover that flips to my one line */
export const BookCard = ({ b, h }) => {
  const [flip, setFlip] = useState(false);
  return (
    <button type="button" className={`bk${flip ? ' on' : ''}`} onClick={() => setFlip((x) => !x)} aria-pressed={flip}
      aria-label={`${b.title} by ${b.author}. ${flip ? 'Show cover' : 'Read my note'}`} style={{ height: h, width: h * 0.66 }}>
      <span className="bk-in">
        <span className="bk-face" style={{ background: b.tone }}>
          <span style={{ fontFamily: F.display, fontSize: Math.min(h * 0.085, (h * 0.66 - 28) / (Math.max(...b.title.split(' ').map((w) => w.length)) * 0.56)), lineHeight: 1.05, color: C.card }}>{b.title}</span>
          <span style={{ fontFamily: F.label, fontSize: 10, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'rgba(247,248,246,.8)' }}>{b.author}</span>
        </span>
        <span className="bk-face bk-back">
          <span style={{ fontFamily: F.hand, fontSize: Math.max(15, h * 0.065), lineHeight: 1.3, color: C.ink }}>{b.insight}</span>
          <span style={{ fontFamily: F.label, fontSize: 9, letterSpacing: '0.14em', textTransform: 'uppercase', color: C.muted }}>{b.title}</span>
        </span>
      </span>
    </button>
  );
};

/* the stillness frame: no photo, just breath. Tap to sit for a minute, with a bell */
const Breath = ({ h, dark = true }) => {
  const [sit, setSit] = useState(0);
  const t = useRef(0);
  useEffect(() => () => clearInterval(t.current), []);
  const start = () => {
    if (sit) { clearInterval(t.current); setSit(0); return; }
    bell();
    setSit(60);
    t.current = setInterval(() => setSit((s) => { if (s <= 1) { clearInterval(t.current); bell(); return 0; } return s - 1; }), 1000);
  };
  return (
    <button type="button" className="br" onClick={start} aria-pressed={!!sit}
      aria-label={sit ? `Sitting, ${sit} seconds left. Tap to stop` : 'Ten minutes, every day. Tap to sit for one minute with a bell'}
      style={{ height: h, width: h * 0.8, background: dark ? '#0B1622' : C.card, color: dark ? C.paper : C.ink }}>
      <span className="br-dot" />
      <span style={{ position: 'relative', fontFamily: F.hand, fontSize: 20 }}>{sit ? `${sit}s` : '10 minutes'}</span>
      <span style={{ position: 'relative', fontFamily: F.label, fontSize: 10, letterSpacing: '0.16em', textTransform: 'uppercase', opacity: 0.7 }}>{sit ? 'breathe' : 'every day · tap to sit'}</span>
    </button>
  );
};

const Frame = ({ p, h, onOpen, dim }) => (
  <button type="button" className="fr" onClick={onOpen} aria-label={`Open: ${p.caption}, ${p.place}`}
    style={{ height: h, width: h * (p.w / p.h), background: p.tone, opacity: dim ? 0.22 : 1, filter: dim ? 'grayscale(1)' : 'none' }}>
    <img src={thumb(p.src)} alt={`${p.caption}, ${p.place}`} loading="lazy" decoding="async" />
  </button>
);

const Head = ({ which, title, line }) => (
  <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'flex-end', justifyContent: 'space-between', gap: 16 }}>
    <div>
      <BackLink href="#about">Back to the shop</BackLink>
      <h1 style={{ margin: '18px 0 0', fontFamily: F.display, fontWeight: 400, fontSize: 'clamp(40px, 6vw, 72px)', lineHeight: 1 }}>{title}</h1>
      <p style={{ margin: '10px 0 0', fontFamily: F.body, fontStyle: 'italic', fontSize: 19, color: C.inkSoft }}>{line}</p>
    </div>
    <nav aria-label="Prototypes" style={{ display: 'flex', gap: 8 }}>
      {['a', 'b', 'c'].map((x) => (
        <a key={x} href={`#/proto/${x}`} aria-current={which === x ? 'page' : undefined} style={{
          width: 44, height: 44, borderRadius: '50%', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', textDecoration: 'none',
          border: `2px solid ${C.ink}`, background: which === x ? C.gold : C.card, color: C.ink, fontFamily: F.label, fontWeight: 700,
        }}>{x.toUpperCase()}</a>
      ))}
    </nav>
  </div>
);

/* ---------- A. The rack and one roll ---------- */
const ROLL_A = ['quicksnap', 'skyline-trail', 'rainier-look', 'rainier-lichen', 'paradise-sunset', 'teton-barn', 'cascade-canyon', 'film-jenny-lake',
  'film-you-are-here', 'idaho-overlook', '#breath', 'park-bench', 'idaho-dock', 'kayak', 'home-shelf', '#books', 'vietnam-ao-dai', 'home-meal', 'home-bbq', 'dish-1', 'dish-5',
  'home-fried-rice', 'home-tiramisu', 'dish-4', 'film-shoshone', 'bogus-basin', 'canyon-falls', 'pike-flowers', 'quad-tree', 'ivy-hall',
  'chicago-loop', 'anne-frank-memorial', 'film-lodge', 'film-window', 'micron-hike'];

export const KeepsakeRoll = () => {
  const [key, setKey] = useState('camera');
  const [open, setOpen] = useState(null);
  const strip = useRef(null);
  const [h, setH] = useState(240);
  useEffect(() => { const r = () => setH(window.innerWidth < 560 ? 190 : 260); r(); window.addEventListener('resize', r); return () => window.removeEventListener('resize', r); }, []);

  const items = ROLL_A.flatMap((x) => (x === '#books' ? BOOKS.map((b) => ({ t: 'book', b, tags: ['books', 'still'] }))
    : x === '#breath' ? [{ t: 'breath', tags: ['still'] }] : [{ t: 'photo', p: P[x], tags: P[x].tags }]));
  const lit = (it) => key === 'camera' || it.tags.includes(key);
  const photos = items.filter((it) => it.t === 'photo' && lit(it)).map((it) => it.p);

  const show = (id) => {
    setKey(id);
    requestAnimationFrame(() => {
      const el = strip.current?.querySelector(id === 'camera' ? '[data-i="0"]' : `[data-tags~="${id}"]`);
      if (el) strip.current.scrollTo({ left: el.offsetLeft - 24, behavior: reduced() ? 'auto' : 'smooth' });
    });
  };
  const push = (id) => {
    demo.current.forEach(clearTimeout); // a real tap ends the demo
    show(id);
    note(`key-${id}`, `${KEYS.find((k) => k.id === id).label} keychain`);
  };

  // the first time the rack comes into view, it shows how it works instead of saying it:
  // a breeze swings every keychain, then a pretend tap on Vietnam slides the roll there, then Camera brings it back
  const rack = useRef(null);
  const demo = useRef([]);
  const [wind, setWind] = useState(0);
  const [tap, setTap] = useState({});
  useEffect(() => {
    if (reduced() || !rack.current) return undefined;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const at = (ms, f) => demo.current.push(setTimeout(f, ms));
      at(200, () => setWind(1));
      at(1700, () => { setTap({ vietnam: 1 }); show('vietnam'); });
      at(4200, () => { setTap({ vietnam: 1, camera: 1 }); show('camera'); });
    }, { threshold: 0.6 });
    io.observe(rack.current);
    return () => { io.disconnect(); demo.current.forEach(clearTimeout); };
  }, []);
  const nudge = (d) => strip.current?.scrollBy({ left: d * strip.current.clientWidth * 0.8, behavior: reduced() ? 'auto' : 'smooth' });

  return (
    <>
      <div ref={rack} style={{ marginTop: 'clamp(48px, 7vw, 80px)' }}><Rack active={key} onPush={push} wind={wind} tap={tap} /></div>
      <div style={{ marginTop: 36, position: 'relative' }}>
        <div ref={strip} className="roll" tabIndex={0} aria-label="My roll of film. Use arrow keys or swipe">
          {items.map((it, i) => (
            <div key={i} data-i={i} data-tags={it.tags.join(' ')} className="roll-cell">
              {it.t === 'photo' && <Frame p={it.p} h={h} dim={!lit(it)} onOpen={() => setOpen(photos.indexOf(it.p) >= 0 ? photos.indexOf(it.p) : 0)} />}
              {it.t === 'book' && <div style={{ opacity: lit(it) ? 1 : 0.22, filter: lit(it) ? 'none' : 'grayscale(1)', transition: 'opacity .5s, filter .5s' }}><BookCard b={it.b} h={h} /></div>}
              {it.t === 'breath' && <div style={{ opacity: lit(it) ? 1 : 0.22, transition: 'opacity .5s' }}><Breath h={h} /></div>}
            </div>
          ))}
          <a href="#/darkroom" className="roll-end" style={{ height: h }}>{ABOUT.rollEnd} →</a>
        </div>
        <div style={{ marginTop: 14, display: 'flex', justifyContent: 'flex-end', gap: 10 }}>
          <button type="button" className="dr-lb-btn dark" onClick={() => nudge(-1)} aria-label="Scroll roll back">←</button>
          <button type="button" className="dr-lb-btn dark" onClick={() => nudge(1)} aria-label="Scroll roll forward">→</button>
        </div>
      </div>
      {open != null && photos.length > 0 && <Lightbox list={photos} at={open} setAt={setOpen} close={() => setOpen(null)} />}
    </>
  );
};

const ProtoA = () => (
  <>
    <Head which="a" title={ABOUT.title} line="" />
    <KeepsakeRoll />
  </>
);

/* ---------- B. Real keychains, each opening in place ---------- */
const FAN_B = {
  vietnam: ['home-bbq', 'home-meal', 'dish-1', 'home-fried-rice', 'dish-5', 'dish-3', 'home-tiramisu', 'dish-4'],
  mountain: ['teton-barn', 'rainier-look', 'cascade-canyon', 'skyline-trail', 'paradise-sunset', 'film-jenny-lake', 'bogus-basin', 'canyon-falls', 'micron-hike'],
  still: ['idaho-overlook', 'cascade-canyon', 'home-meal', 'park-bench', 'idaho-dock', 'paradise-sunset'],
  camera: ['quicksnap', 'film-shoshone', 'pike-flowers', 'chicago-loop', 'quad-tree', 'film-window', 'anne-frank-memorial', 'film-lodge'],
};
const ProtoB = () => {
  const [key, setKey] = useState(null);
  const [open, setOpen] = useState(null);
  const h = 300;
  const push = (id) => { setKey(id); if (id === 'still') bell(); };
  const list = key && key !== 'books' ? FAN_B[key].map((x) => P[x]) : [];
  return (
    <>
      <Head which="b" title="Real keychains." line="Each one opens its own little stack, right here." />
      <div style={{ marginTop: 56 }}><Rack active={key} onPush={push} /></div>
      <div aria-live="polite" style={{ marginTop: 40, minHeight: 360 }}>
        {!key && <p style={{ textAlign: 'center', fontFamily: F.hand, fontSize: 22, color: C.muted }}>Push a keychain.</p>}
        {key && (
          <div key={key} className="pop">
            <div className="fanrow">
              {key === 'still' && <div className="fan-card" style={{ rotate: '-2deg' }}><Breath h={h} dark={false} /></div>}
              {key === 'books' && BOOKS.map((b, i) => <div key={b.id} className="fan-card" style={{ rotate: `${[-2, 1.5, -1, 2][i % 4]}deg` }}><BookCard b={b} h={h} /></div>)}
              {list.map((p, i) => (
                <div key={p.id} className="fan-card" style={{ rotate: `${[2, -1.5, 1, -2.2][i % 4]}deg` }}>
                  <Frame p={p} h={h} onOpen={() => setOpen(i)} />
                </div>
              ))}
            </div>
            <p style={{ marginTop: 6, textAlign: 'center', fontFamily: F.label, fontSize: 11, fontWeight: 600, letterSpacing: '0.18em', textTransform: 'uppercase', color: C.muted }}>
              Swipe · tap to open {key === 'camera' && <>· <a href="#/darkroom">see every roll</a></>}
            </p>
          </div>
        )}
      </div>
      {open != null && <Lightbox list={list} at={open} setAt={setOpen} close={() => setOpen(null)} />}
    </>
  );
};

/* ---------- C. A day, on one roll ---------- */
const DAY = [
  { id: 'dawn', time: '5:40', label: 'Dawn', bg: '#F3E4C8', ink: C.ink, photos: ['teton-barn', 'skyline-trail', 'rainier-look'] },
  { id: 'trail', time: '10:15', label: 'On the trail', bg: '#DCE8E4', ink: C.ink, photos: ['cascade-canyon', 'idaho-overlook', 'film-shoshone', 'canyon-falls'] },
  { id: 'city', time: '14:30', label: 'Somewhere in between', bg: '#E6E2DA', ink: C.ink, photos: ['pike-flowers', 'quad-tree', 'chicago-loop'] },
  { id: 'kitchen', time: '18:05', label: 'The kitchen', bg: '#E9CFA8', ink: C.ink, photos: ['home-bbq', 'home-meal', 'dish-5', 'home-fried-rice'] },
  { id: 'dusk', time: '20:20', label: 'Last light', bg: '#3A3F52', ink: C.paper, photos: ['paradise-sunset', 'park-bench', 'idaho-dock'] },
  { id: 'night', time: '22:45', label: 'Night', bg: '#0B1622', ink: C.paper, photos: [] },
];
const ProtoC = () => {
  const [now, setNow] = useState(0);
  const [open, setOpen] = useState(null);
  const refs = useRef([]);
  const all = DAY.flatMap((d) => d.photos.map((x) => P[x]));
  useEffect(() => {
    const obs = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) setNow(Number(e.target.dataset.i)); }), { rootMargin: '-45% 0px -45% 0px' });
    refs.current.forEach((el) => el && obs.observe(el));
    return () => obs.disconnect();
  }, []);
  const d = DAY[now];
  return (
    <div className="day" style={{ background: d.bg, color: d.ink, margin: '-40px calc(50% - 50vw) -120px', padding: '40px 24px 120px' }}>
      <div style={{ maxWidth: 1240, margin: '0 auto' }}>
        <Head which="c" title="A day, on one roll." line="Dawn on a trail to a quiet sit at night." />
        {/* the home-page version: six frames, morning to night */}
        <div className="daystrip" aria-label="The day at a glance">
          {DAY.map((x, i) => (
            <a key={x.id} href={`#/proto/c`} onClick={(e) => { e.preventDefault(); refs.current[i]?.scrollIntoView({ behavior: reduced() ? 'auto' : 'smooth' }); }}
              style={{ background: x.bg, color: x.ink }} aria-label={`${x.time} ${x.label}`}>
              {x.photos[0] ? <img src={thumb(P[x.photos[0]].src)} alt="" loading="lazy" /> : <span className="br-dot small" />}
              <span>{x.time}</span>
            </a>
          ))}
        </div>
        {DAY.map((x, i) => (
          <section key={x.id} data-i={i} ref={(el) => { refs.current[i] = el; }} style={{ marginTop: i ? 40 : 100, minHeight: '70vh' }}>
            <div aria-hidden="true" className="pause"><span className="br-dot small" /></div>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 18 }}>
              <span style={{ fontFamily: F.mono, fontSize: 'clamp(40px, 7vw, 88px)', lineHeight: 1, opacity: 0.85 }}>{x.time}</span>
              <span style={{ fontFamily: F.body, fontStyle: 'italic', fontSize: 'clamp(20px, 2.4vw, 28px)' }}>{x.label}</span>
            </div>
            {x.photos.length > 0 && (
              <div className="day-photos">
                {x.photos.map((id, k) => {
                  const p = P[id];
                  return (
                    <button key={id} type="button" className={`dp dp-${k % 4}`} onClick={() => setOpen(all.indexOf(p))} aria-label={`Open: ${p.caption}, ${p.place}`}>
                      <img src={k === 0 ? p.src : thumb(p.src)} alt={`${p.caption}, ${p.place}`} loading="lazy" style={{ aspectRatio: `${p.w} / ${p.h}`, background: p.tone }} />
                    </button>
                  );
                })}
              </div>
            )}
            {x.id === 'night' && (
              <div style={{ marginTop: 48, display: 'flex', flexWrap: 'wrap', gap: '40px 64px', alignItems: 'center', justifyContent: 'center' }}>
                <div aria-label="The nightstand" style={{ display: 'flex', flexDirection: 'column-reverse', gap: 0, width: 'min(420px, 100%)' }}>
                  {BOOKS.map((b, k) => <NightBook key={b.id} b={b} k={k} />)}
                </div>
                <Breath h={320} />
              </div>
            )}
          </section>
        ))}
      </div>
      {open != null && <Lightbox list={all} at={open} setAt={setOpen} close={() => setOpen(null)} />}
    </div>
  );
};
const NightBook = ({ b, k }) => {
  const [on, setOn] = useState(false);
  return (
    <div>
      <button type="button" onClick={() => setOn((x) => !x)} aria-expanded={on} style={{
        width: `${[92, 84, 96, 80, 90, 86, 94, 82][k % 8]}%`, marginLeft: `${[2, 8, 0, 10, 4, 6, 1, 9][k % 8]}%`, minHeight: 40, textAlign: 'left', cursor: 'pointer',
        background: b.tone, color: C.card, border: `2px solid ${C.ink}`, borderRadius: 6, padding: '8px 14px', fontFamily: F.label, fontSize: 13, fontWeight: 600,
      }}>{b.title}</button>
      {on && <p className="pop" style={{ margin: '6px 0 10px', fontFamily: F.hand, fontSize: 19, lineHeight: 1.35 }}>{b.insight}</p>}
    </div>
  );
};

export const Prototypes = ({ which = 'a' }) => (
  <section style={{ maxWidth: 1240, margin: '0 auto', padding: '40px 24px 120px', color: C.ink }}>
    {which === 'b' ? <ProtoB /> : which === 'c' ? <ProtoC /> : <ProtoA />}
  </section>
);

export const PROTO_CSS = `
.pc { background: none; border: 0; padding: 0; cursor: pointer; display: flex; flex-direction: column; align-items: center; flex: 0 1 150px; min-width: 0; color: ${C.ink}; font: inherit; }
.pc > span:first-child { display: block; transform-origin: 50% 6px; }
.pc-acrylic { display: block; width: clamp(64px, 11vw, 120px); aspect-ratio: 4 / 5; margin-top: -2px; padding: 5px; border-radius: 60px 60px 14px 14px;
  background: linear-gradient(140deg, rgba(255,255,255,.75), rgba(220,230,238,.35)); border: 2px solid ${C.ink}; box-shadow: 0 10px 18px rgba(15,32,56,.18); position: relative; }
.pc-acrylic img { width: 100%; height: 100%; object-fit: cover; display: block; border-radius: 54px 54px 9px 9px; }
.pc-acrylic::after { content: ''; position: absolute; inset: 5px; border-radius: 54px 54px 9px 9px; pointer-events: none;
  background: linear-gradient(115deg, rgba(255,255,255,.45) 0 18%, transparent 30% 100%); }
.pc-label { margin-top: 12px; padding: 0 8px; border-radius: 999px; font-family: ${F.body}; font-style: italic; font-size: clamp(14px, 2.2vw, 20px); transition: background .3s; }
.pc:hover .pc-acrylic { translate: 0 -3px; }
@keyframes pcSwing { 0% { rotate: 0deg } 15% { rotate: calc(var(--dir) * 26deg) } 35% { rotate: calc(var(--dir) * -16deg) } 55% { rotate: calc(var(--dir) * 9deg) } 75% { rotate: calc(var(--dir) * -4deg) } 100% { rotate: 0deg } }
.pc-swing { animation: pcSwing 1.6s ease-out both; }
.pc { position: relative; }
.pc-tap { position: absolute; left: 50%; top: 58%; width: 44px; height: 44px; margin: -22px 0 0 -22px; border-radius: 50%; pointer-events: none; z-index: 2;
  background: rgba(237,190,92,.55); border: 2px solid ${C.gold}; animation: pcTap 1s ease-out both; }
@keyframes pcTap { 0% { scale: .3; opacity: 0 } 20% { scale: .8; opacity: 1 } 45% { scale: .6; opacity: 1 } 100% { scale: 2.2; opacity: 0 } }

.roll { display: flex; gap: 10px; align-items: center; overflow-x: auto; scroll-snap-type: x proximity; padding: 26px 14px; background: #15110E; border-radius: 6px; position: relative;
  scrollbar-width: thin; scrollbar-color: ${C.inkSoft} transparent; }
.roll::before, .roll::after { content: none; }
.roll { background-image: repeating-linear-gradient(90deg, transparent 0 8px, rgba(238,240,238,.7) 8px 18px, transparent 18px 26px), repeating-linear-gradient(90deg, transparent 0 8px, rgba(238,240,238,.7) 8px 18px, transparent 18px 26px);
  background-size: 26px 8px, 26px 8px; background-position: 0 8px, 0 calc(100% - 8px); background-repeat: repeat-x; background-attachment: local; }
.roll-cell { flex-shrink: 0; scroll-snap-align: start; }
.roll-end { flex-shrink: 0; display: flex; align-items: center; justify-content: center; width: 180px; color: ${C.gold}; font-family: ${F.label}; font-size: 12px; font-weight: 600; letter-spacing: .1em; text-transform: uppercase; text-decoration: none; border: 1.5px dashed rgba(237,190,92,.6); border-radius: 4px; }
.fr { display: block; padding: 0; border: 0; cursor: zoom-in; overflow: hidden; border-radius: 2px; transition: opacity .5s, filter .5s, translate .3s; }
.fr img { width: 100%; height: 100%; object-fit: cover; display: block; }
.fr:hover { translate: 0 -4px; }

.bk { padding: 0; border: 0; background: none; cursor: pointer; perspective: 900px; display: block; }
.bk-in { position: relative; display: block; width: 100%; height: 100%; transition: transform .6s; transform-style: preserve-3d; }
.bk.on .bk-in { transform: rotateY(180deg); }
.bk-face { position: absolute; inset: 0; backface-visibility: hidden; display: flex; flex-direction: column; justify-content: space-between; gap: 8px; padding: 14px 12px; text-align: left;
  border-radius: 3px 8px 8px 3px; border: 2px solid ${C.ink}; box-shadow: inset 6px 0 0 rgba(0,0,0,.18); }
.bk-back { background: ${C.card}; transform: rotateY(180deg); box-shadow: none; background-image: repeating-linear-gradient(0deg, transparent 0 25px, ${C.glass} 25px 26px); }
.bk-stub { font-family: ${F.mono}; font-size: 9px; color: rgba(247,248,246,.65); border-top: 1px dashed rgba(247,248,246,.5); padding-top: 4px; }

.br { position: relative; overflow: hidden; border: 2px solid ${C.ink}; border-radius: 4px; cursor: pointer; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 6px; font: inherit; }
.br-dot { position: absolute; width: 46%; aspect-ratio: 1; border-radius: 50%; background: radial-gradient(circle, rgba(237,190,92,.55), rgba(237,190,92,0) 70%); animation: breathe 10s ease-in-out infinite; }
.br-dot.small { position: static; display: inline-block; width: 26px; }
@keyframes breathe { 0%, 100% { scale: .55; opacity: .55 } 50% { scale: 1.25; opacity: 1 } }

.fanrow { display: flex; gap: 26px; overflow-x: auto; padding: 30px 20px 26px; scroll-snap-type: x mandatory; }
.fan-card { flex-shrink: 0; scroll-snap-align: center; background: ${C.card}; padding: 8px; border: 1.5px solid ${C.ink}; border-radius: ${R.sm}px; box-shadow: 0 12px 24px rgba(15,32,56,.16); }

.day { transition: background-color 1.2s ease, color 1.2s ease; }
.daystrip { margin-top: 36px; display: grid; grid-template-columns: repeat(6, 1fr); gap: 6px; border: 2px solid currentColor; border-radius: 8px; padding: 6px; }
.daystrip a { position: relative; display: flex; align-items: center; justify-content: center; aspect-ratio: 3 / 4; overflow: hidden; border-radius: 4px; text-decoration: none; }
.daystrip img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
.daystrip span:last-child { position: absolute; left: 6px; bottom: 4px; font-family: ${F.mono}; font-size: 11px; color: #fff; text-shadow: 0 1px 3px rgba(0,0,0,.6); }
.pause { display: flex; justify-content: center; margin-bottom: 40px; }
.day-photos { margin-top: 36px; display: grid; grid-template-columns: repeat(12, 1fr); gap: 24px; align-items: start; }
.dp { padding: 0; border: 0; background: none; cursor: zoom-in; }
.dp img { width: 100%; display: block; border-radius: 3px; object-fit: cover; }
.dp-0 { grid-column: 1 / span 8; }
.dp-1 { grid-column: 9 / span 4; margin-top: 120px; }
.dp-2 { grid-column: 3 / span 4; margin-top: -40px; }
.dp-3 { grid-column: 8 / span 5; margin-top: 40px; }
.dr-lb-btn.dark { color: ${C.ink}; border-color: ${C.ink}; }

@media (max-width: 640px) {
  .day-photos { grid-template-columns: repeat(6, 1fr); gap: 16px; }
  .dp-0 { grid-column: 1 / -1; } .dp-1 { grid-column: 1 / span 4; margin-top: 0; } .dp-2 { grid-column: 3 / span 4; margin-top: 0; } .dp-3 { grid-column: 1 / -1; margin-top: 0; }
  .daystrip { grid-template-columns: repeat(3, 1fr); }
}
@media (prefers-reduced-motion: reduce) {
  .pc-swing, .br-dot, .pc-tap { animation: none; }
  .pc-tap { display: none; }
  .bk-in, .day { transition: none; }
}
`;
