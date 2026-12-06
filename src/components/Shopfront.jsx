import React, { useCallback, useEffect, useRef, useState } from 'react';
import { C, F, R, arch } from '../theme';
import { NAV, LINKS, SHOPFRONT as S } from '../data';
import { ArrowLink, PillButton, Photo, Reveal } from './ui';
import { KeepsakesNote } from './Keepsakes';

/* Sticky top bar: name, one dot per room for scroll progress, shelf links, Resume */
const ROOMS = NAV.length;
export const TopBar = () => {
  const [dots, setDots] = useState(1);
  useEffect(() => {
    const h = () => {
      const max = document.body.scrollHeight - window.innerHeight;
      setDots(Math.min(ROOMS, Math.floor((max > 0 ? window.scrollY / max : 0) * ROOMS) + 1));
    };
    window.addEventListener('scroll', h);
    h();
    return () => window.removeEventListener('scroll', h);
  }, []);

  /* which room you are in: the section crossing a line 35% down the screen */
  const [here, setHere] = useState(null);
  useEffect(() => {
    const h = () => {
      const y = window.innerHeight * 0.35;
      let cur = null;
      NAV.forEach(([id]) => { const r = document.getElementById(id)?.getBoundingClientRect(); if (r && r.top <= y && r.bottom > y) cur = id; });
      setHere(cur);
    };
    window.addEventListener('scroll', h, { passive: true });
    window.addEventListener('resize', h);
    h();
    return () => { window.removeEventListener('scroll', h); window.removeEventListener('resize', h); };
  }, []);

  return (
    <div style={{ position: 'sticky', top: 0, zIndex: 50, background: 'rgba(238,240,238,0.94)', borderBottom: '1px solid #DDE1DD' }}>
      <div style={{ maxWidth: 1240, margin: '0 auto', padding: '10px 24px', display: 'flex', alignItems: 'center', gap: 20 }}>
        <a href="#top" style={{ display: 'flex', alignItems: 'center', gap: 12, textDecoration: 'none', color: C.ink }}>
          <span style={{ display: 'flex', gap: 5, alignItems: 'center' }} aria-hidden="true">
            {[...Array(ROOMS)].map((_, i) => (
              <span key={i} style={{
                width: i < dots ? 7 : 5, height: i < dots ? 7 : 5, borderRadius: '50%',
                background: i < dots ? C.matcha : C.sageDim, transition: 'all .4s ease',
              }} />
            ))}
          </span>
          <span style={{ fontFamily: F.display, fontSize: 22, whiteSpace: 'nowrap' }}><em style={{ color: C.red }}>{S.brand.mai}</em> {S.brand.rest}</span>
        </a>
        <nav aria-label="Shop shelves" className="nav-links" style={{
          display: 'flex', alignItems: 'center', gap: 22, marginLeft: 'auto',
          fontFamily: F.label, fontSize: 12, fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', color: C.ink,
        }}>
          {NAV.map(([id, label]) => (
            <a key={id} href={`#${id}`} className={`nav-text${here === id ? ' is-here' : ''}`} aria-current={here === id ? 'location' : undefined}
              style={{ textDecoration: 'none' }}>{label}</a>
          ))}
          <PillButton href={LINKS.resume}>Resume</PillButton>
        </nav>
      </div>
    </div>
  );
};

const Door = ({ side }) => {
  const left = side === 'left';
  return (
    <div className={left ? 'door-l' : 'door-r'} aria-hidden="true" style={{
      position: 'absolute', top: 0, [left ? 'left' : 'right']: 0, width: '50%', height: '100%',
      background: C.matcha, border: `4px solid ${C.ink}`,
      borderRadius: left ? `160px 0 0 ${R.md}px` : `0 160px ${R.md}px 0`,
      padding: '70px 22px 30px', display: 'flex', flexDirection: 'column', gap: 16,
    }}>
      <div style={{ flex: 1, border: `3px solid ${C.ink}`, borderRadius: left ? '110px 0 0 0' : '0 110px 0 0', background: C.teal }} />
      <div style={{ height: 110, border: `3px solid ${C.ink}`, borderRadius: R.sm, background: C.teal }} />
      <div style={{
        position: 'absolute', [left ? 'right' : 'left']: 16, top: '54%', width: 12, height: 12,
        borderRadius: '50%', background: C.gold, border: `2px solid ${C.ink}`,
      }} />
    </div>
  );
};

/* The counter: the note, the member card and the skill tags in one row.
   Desktop: 45 / 25 / 30. Tablet: note on top, card and tags side by side. Phone: stacked. */
const Tags = ({ items, start = 0 }) => (
  <ul aria-label="Skills" style={{ margin: 0, padding: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 12 }}>
    {items.map((t, k) => (
      <li key={t.title} style={{
        display: 'flex', flexDirection: 'column', gap: 4, padding: '10px 16px 10px 32px',
        background: C.sand, border: `2px solid ${C.ink}`, borderRadius: `${R.xs}px ${R.lg}px ${R.lg}px ${R.xs}px`,
        position: 'relative', transform: `rotate(${[-0.8, 0.6, -0.5][(start + k) % 3]}deg)`,
      }}>
        <span aria-hidden="true" style={{ position: 'absolute', left: 10, top: '50%', marginTop: -6, width: 12, height: 12, borderRadius: '50%', background: C.paper, border: `2px solid ${C.ink}` }} />
        <span style={{ fontFamily: F.label, fontSize: 11, letterSpacing: '0.14em', fontWeight: 700, textTransform: 'uppercase' }}>{t.title}</span>
        <span style={{ fontFamily: F.body, fontSize: 16, lineHeight: 1.4, color: C.ink }}>{t.items.join(' · ')}</span>
      </li>
    ))}
  </ul>
);

const Counter = () => (
  <div className="counter-row" style={{ marginTop: 'clamp(48px, 8vw, 80px)', width: '100%', color: C.ink }}>
    <div className="cr-note"><KeepsakesNote /></div>

    <Reveal className="cr-card">
      <div style={{ background: C.ink, color: C.paper, borderRadius: R.lg, padding: '18px 20px', display: 'flex', flexDirection: 'column', gap: 8, boxShadow: `6px 6px 0 ${C.sky}` }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontFamily: F.label, fontSize: 11, fontWeight: 600, letterSpacing: '0.22em', color: C.sky }}>MEMBER CARD</span>
          <span style={{ width: 30, height: 22, borderRadius: 5, background: C.gold }} />
        </div>
        <span style={{ fontFamily: F.display, fontSize: 24, lineHeight: 1.1 }}>{S.member.school}</span>
        <span style={{ fontFamily: F.body, fontSize: 16, color: C.glass }}>{S.member.degree}</span>
        <div style={{ marginTop: 8, display: 'flex', justifyContent: 'space-between', borderTop: `1px dashed ${C.inkSoft}`, paddingTop: 10, fontFamily: F.label, fontSize: 13, fontWeight: 500 }}>
          <span>{S.member.date}</span>
          <span style={{ color: C.gold, fontWeight: 700 }}>{S.member.gpa}</span>
        </div>
      </div>
      <div style={{ marginTop: 24 }}><Tags items={S.skills.slice(-1)} start={2} /></div>
    </Reveal>

    <Reveal className="cr-skills" delay={120}><Tags items={S.skills.slice(0, -1)} /></Reveal>
  </div>
);

/* ---------- The opening: doors swing onto the hero, "My" flips into 'Mai', tagline, headline, markers ----------
   Plays once per browser session. Click, scroll or a key skips to the end. Reduced motion shows the end. */
const SEEN = 'mm-doors-seen';
const T = { flip: 1400, flipMid: 225, end: 3300 }; // ms; the rest of the timing lives in HERO_CSS

const readSeen = () => { try { return sessionStorage.getItem(SEEN) === '1'; } catch { return false; } };
const markSeen = () => { try { sessionStorage.setItem(SEEN, '1'); } catch { /* private mode: replay next time */ } };
const reduced = () => typeof window !== 'undefined' && !!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

const useOpening = () => {
  const [play] = useState(() => !readSeen() && !reduced());
  const [done, setDone] = useState(!play);
  const [word, setWord] = useState(play ? 'my' : 'mai'); // what the flip slot shows
  const [flipping, setFlipping] = useState(false);
  const timers = useRef([]);
  const later = (fn, ms) => timers.current.push(setTimeout(fn, ms));
  const clear = () => { timers.current.forEach(clearTimeout); timers.current = []; };

  const finish = useCallback(() => { clear(); setFlipping(false); setWord('mai'); setDone(true); markSeen(); }, []);

  useEffect(() => {
    if (!play) return undefined;
    later(() => setFlipping(true), T.flip);
    later(() => setWord('mai'), T.flip + T.flipMid);
    later(() => setFlipping(false), T.flip + 2 * T.flipMid);
    later(finish, T.end);
    const skip = () => finish();
    const opts = { once: true, passive: true };
    ['pointerdown', 'keydown', 'wheel', 'touchmove', 'scroll'].forEach((e) => window.addEventListener(e, skip, opts));
    return () => { clear(); ['pointerdown', 'keydown', 'wheel', 'touchmove', 'scroll'].forEach((e) => window.removeEventListener(e, skip, opts)); };
  }, [play, finish]);

  /* hover replays the pun: 'Mai' flips to My, then back */
  const replay = () => {
    if (!done || flipping || reduced()) return;
    clear();
    setFlipping(true);
    later(() => setWord('my'), T.flipMid);
    later(() => setFlipping(false), 2 * T.flipMid);
    later(() => setFlipping(true), 2 * T.flipMid + 500);
    later(() => setWord('mai'), 3 * T.flipMid + 500);
    later(() => setFlipping(false), 4 * T.flipMid + 500);
  };

  return { stage: done ? 'final' : 'play', word, flipping, replay };
};

/* "My" and 'Mai' share one slot, so "Memoirs" never moves */
const Title = ({ word, flipping, onHover }) => (
  <h1 onMouseEnter={onHover} style={{ margin: 0, fontFamily: F.display, fontWeight: 400, fontSize: 'clamp(46px, 10.5vw, 132px)', lineHeight: 1, letterSpacing: '-0.015em', whiteSpace: 'nowrap', cursor: 'default' }}>
    <span className="sr-only">{S.brand.full}</span>
    <span aria-hidden="true" style={{ display: 'inline-flex', alignItems: 'baseline', gap: '0.24em' }}>
      <span className={`flip-slot${flipping ? ' is-flipping' : ''}`}>
        <span style={{ visibility: word === 'my' ? 'visible' : 'hidden', color: C.ink }}>{S.brand.pun}</span>
        <em style={{ visibility: word === 'mai' ? 'visible' : 'hidden', color: C.red }}>{S.brand.mai}</em>
      </span>
      <span style={{ color: C.ink }}>{S.brand.rest}</span>
    </span>
  </h1>
);

const Marked = ({ text }) => (
  <>{text.split(/\*\*(.+?)\*\*/).map((x, i) => (i % 2 ? <span key={i} className={`hm hm-${(i - 1) / 2}`}>{x}</span> : x))}</>
);

export const Shopfront = () => {
  const scallops = [C.red, C.card, C.sky, C.card];
  const { stage, word, flipping, replay } = useOpening();
  return (
    <header id="top" className={`hero hero-${stage}`}>
      <div className="awning" style={{ height: 64, borderBottom: `3px solid ${C.ink}` }} />
      <div style={{ display: 'flex', justifyContent: 'center', marginTop: -2, overflow: 'hidden' }}>
        {[...Array(18)].map((_, i) => (
          <div key={i} style={{
            width: 88, height: 28, flexShrink: 0, borderRadius: '0 0 44px 44px',
            background: scallops[i % 4], border: `3px solid ${C.ink}`, borderTop: 'none',
          }} />
        ))}
      </div>

      <div style={{ maxWidth: 1240, margin: '0 auto', padding: '24px 24px 64px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        {/* hanging sign */}
        <a className="sign" href={LINKS.resume} target="_blank" rel="noreferrer"
          aria-label="Open to work: open my resume"
          style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginBottom: 18, textDecoration: 'none', cursor: 'pointer' }}>
          <svg width="120" height="34" viewBox="0 0 120 34" aria-hidden="true">
            <path d="M60 2 L14 32 M60 2 L106 32" stroke={C.ink} strokeWidth="2" fill="none" />
            <circle cx="60" cy="3" r="3" fill={C.ink} />
          </svg>
          <div style={{
            background: C.red, color: C.card, border: `3px solid ${C.ink}`, borderRadius: R.sm,
            padding: '8px 22px 6px', marginTop: -3, display: 'flex', flexDirection: 'column', alignItems: 'center',
          }}>
            <span style={{ fontFamily: F.display, fontSize: 32, letterSpacing: '0.1em', lineHeight: 1 }}>{S.signTop}</span>
            <span style={{ fontFamily: F.label, fontSize: 10, fontWeight: 600, letterSpacing: '0.16em', textTransform: 'uppercase', marginTop: 3 }}>{S.signBottom}</span>
          </div>
        </a>

        {/* shop window: the doors open onto it */}
        <div style={{ position: 'relative', width: '100%', maxWidth: 1040, perspective: 1800 }}>
          <div style={{
            border: `4px solid ${C.ink}`, borderRadius: arch('160px'), background: C.glass,
            padding: 'clamp(84px, 11vw, 120px) clamp(16px, 4vw, 28px) clamp(72px, 9vw, 104px)', display: 'flex', flexDirection: 'column', alignItems: 'center',
            textAlign: 'center', boxShadow: `10px 10px 0 ${C.ink}`, position: 'relative', overflow: 'hidden',
          }}>

            {/* polaroid taped to the glass */}
            <div className="polaroid hero-tag" style={{
              position: 'absolute', left: '7%', bottom: 40, transform: 'rotate(-6deg)',
              background: C.card, padding: '8px 8px 22px', border: `1.5px solid ${C.ink}`, borderRadius: R.sm,
              boxShadow: '0 6px 14px rgba(15,32,56,0.18)',
            }}>
              <div style={{ position: 'absolute', top: -10, left: '50%', marginLeft: -22, width: 44, height: 16, background: 'rgba(237,190,92,0.7)' }} />
              <Photo src={S.photo} alt="Tam Mai" tint={C.sand} style={{ width: 92, height: 92, borderRadius: '46px 46px 6px 6px' }} />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', maxWidth: 860, color: C.ink, position: 'relative' }}>
              <Title word={word} flipping={flipping} onHover={replay} />
              <p className="hero-tag" style={{ margin: '14px 0 0', fontFamily: F.label, fontSize: 13, fontWeight: 500, letterSpacing: '0.14em', color: C.muted }}>{S.tagline}</p>
              <p className="hero-head" style={{ margin: 'clamp(22px, 3vw, 30px) 0 0', fontFamily: F.body, fontSize: 'clamp(21px, 2.6vw, 30px)', lineHeight: 1.4, maxWidth: 640, textWrap: 'balance' }}>
                <Marked text={S.headline} />
              </p>
            </div>
          </div>
          <Door side="left" />
          <Door side="right" />
          <span className="door-sign" aria-hidden="true">{S.doorSign}</span>
        </div>

        <a href="#note" className="scroll-cue" style={{
          marginTop: 30, display: 'inline-flex', flexDirection: 'column', alignItems: 'center', gap: 6, minHeight: 44, padding: '4px 12px',
          color: C.inkSoft, textDecoration: 'none', fontFamily: F.label, fontSize: 12, fontWeight: 600, letterSpacing: '0.12em', textTransform: 'uppercase',
        }}>
          {S.scrollCue}
          <svg width="18" height="22" viewBox="0 0 18 22" aria-hidden="true"><path d="M9 2v17M3 13l6 6 6-6" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </a>

        <Counter />

        <div style={{ marginTop: 56, color: C.ink }}>
          <ArrowLink href="#featured" gap={48}>{S.cta}</ArrowLink>
        </div>
      </div>
    </header>
  );
};

/* Footer: the shop's name, once more on the way out */
export const ShopFooter = () => (
  <footer>
    <p style={{ margin: 0, padding: '22px 24px', textAlign: 'center', fontFamily: F.label, fontSize: 13, fontWeight: 500, letterSpacing: '0.06em', color: C.muted }}>
      <em style={{ fontFamily: F.display, fontSize: 17, letterSpacing: 0, color: C.red }}>{S.brand.mai}</em>
      <span style={{ fontFamily: F.display, fontSize: 17, letterSpacing: 0, color: C.ink }}> {S.brand.rest}</span> · {S.tagline}
    </p>
    <div className="awning" style={{ height: 18 }} />
  </footer>
);

/* Timing for the opening (the JS side is in useOpening) */
export const HERO_CSS = `
.door-l, .door-r { transition: none; }
.hero-play .door-l { transform-origin: left center;  animation: doorL .9s cubic-bezier(.65,0,.35,1) .5s both; }
.hero-play .door-r { transform-origin: right center; animation: doorR .9s cubic-bezier(.65,0,.35,1) .5s both; }
.hero-final .door-l { transform-origin: left center;  transform: rotateY(-112deg); }
.hero-final .door-r { transform-origin: right center; transform: rotateY(112deg); }

.door-sign {
  position: absolute; left: 50%; top: 46%; z-index: 3; transform: translate(-50%, -50%) rotate(-3deg); pointer-events: none;
  padding: 8px 14px; background: ${C.card}; border: 2px solid ${C.ink}; border-radius: ${R.sm}px; box-shadow: 3px 3px 0 ${C.ink};
  font-family: ${F.label}; font-size: 12px; font-weight: 700; letter-spacing: .14em; color: ${C.ink}; white-space: nowrap;
}
.hero-play .door-sign { animation: fadeOut .35s ease-in .45s both; }
.hero-final .door-sign { display: none; }

@keyframes fadeOut { from { opacity: 1 } to { opacity: 0 } }
@keyframes fadeIn  { from { opacity: 0 } to { opacity: 1 } }
@keyframes fadeUp  { from { opacity: 0; transform: translateY(10px) } to { opacity: 1; transform: none } }
@keyframes swipe   { from { background-size: 0% 58% } to { background-size: 100% 58% } }
@keyframes flipX   { 0% { transform: rotateX(0) } 50% { transform: rotateX(90deg) } 100% { transform: rotateX(0) } }

.flip-slot { display: inline-grid; justify-items: end; perspective: 600px; }
.flip-slot > * { grid-area: 1 / 1; }
.flip-slot.is-flipping { animation: flipX .45s ease-in-out both; transform-origin: 50% 60%; }

.hero-play .hero-tag  { animation: fadeIn .6s ease-out 1.7s both; }
.hero-play .hero-head { animation: fadeUp .4s ease-out 2s both; }

.hm {
  background-image: linear-gradient(rgba(237,190,92,.55), rgba(237,190,92,.55));
  background-repeat: no-repeat; background-position: 0 92%; background-size: 100% 58%;
  border-radius: 4px; padding: 0 2px; margin: 0 -2px;
  -webkit-box-decoration-break: clone; box-decoration-break: clone;
}
.hero-play .hm   { animation: swipe .3s ease-out both; }
.hero-play .hm-0 { animation-delay: 2.4s; }
.hero-play .hm-1 { animation-delay: 2.7s; }
.hero-play .hm-2 { animation-delay: 3s; }

@media (prefers-reduced-motion: reduce) {
  .door-l, .door-r, .door-sign { display: none !important; }
  .hero-tag, .hero-head, .hm, .flip-slot { animation: none !important; }
}
`;
