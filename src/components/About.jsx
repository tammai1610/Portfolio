import React, { useEffect, useRef, useState } from 'react';
import { C, F, R } from '../theme';
import { ABOUT as A, DARKROOM } from '../data';
import { RollPeek } from './Darkroom';
import { SectionLabel, BigTitle, Reveal, ArrowLink, Scallop } from './ui';
import { note, useLinger } from '../track';

const S = { stroke: C.ink, strokeWidth: 3, strokeLinejoin: 'round' };

const ART = {
  vietnam: { drop: 70, svg: (
    <svg width="124" height="88" viewBox="0 0 124 88" role="img" aria-label="Vietnam flag keychain">
      <rect x="3" y="3" width="118" height="82" rx="10" fill="#DA251D" {...S} />
      <circle cx="62" cy="12" r="4" fill={C.paper} stroke={C.ink} strokeWidth="2" />
      <polygon points="62,22 67.3,37.6 83.7,37.9 70.6,47.8 75.4,63.6 62,54 48.6,63.6 53.4,47.8 40.3,37.9 56.7,37.6" fill="#FFCD00" />
    </svg>
  ) },
  mountain: { drop: 50, svg: (
    <svg width="134" height="134" viewBox="0 0 134 134" role="img" aria-label="Hiking trails badge keychain">
      <defs><clipPath id="trailBadge"><circle cx="67" cy="67" r="58" /></clipPath></defs>
      <circle cx="67" cy="67" r="62" fill={C.card} {...S} />
      <g clipPath="url(#trailBadge)">
        <rect width="134" height="134" fill="#B9D3E8" />
        <circle cx="104" cy="34" r="8" fill={C.gold} />
        {/* Rainier: one big snowy dome */}
        <path d="M-4 104 L44 44 L56 56 L96 104 Z" fill={C.sage} stroke={C.ink} strokeWidth="2.5" strokeLinejoin="round" />
        <path d="M33 58 L44 44 L56 56 L50 60 L44 54 L38 62 Z" fill={C.card} stroke={C.ink} strokeWidth="2" strokeLinejoin="round" />
        {/* Tetons: sharp jagged peaks */}
        <path d="M58 104 L84 50 L92 66 L100 40 L112 70 L138 104 Z" fill={C.teal} stroke={C.ink} strokeWidth="2.5" strokeLinejoin="round" />
        <path d="M95 52 L100 40 L106 56 L101 52 Z" fill={C.card} />
        <rect y="100" width="134" height="40" fill={C.matcha} />
        <path d="M30 134 Q60 112 80 120 T120 106" stroke={C.gold} strokeWidth="2.5" strokeDasharray="5 5" fill="none" />
      </g>
      <circle cx="67" cy="67" r="58" fill="none" stroke={C.ink} strokeWidth="2" />
    </svg>
  ) },
  community: { drop: 34, svg: (
    <svg width="110" height="146" viewBox="0 0 110 146" role="img" aria-label="Event badge on a lanyard" style={{ maxWidth: 100 }}>
      <path d="M55 3 C24 3 26 34 55 42 C84 34 86 3 55 3" fill="none" stroke={C.ink} strokeWidth="10" strokeLinecap="round" />
      <path d="M55 3 C24 3 26 34 55 42 C84 34 86 3 55 3" fill="none" stroke={C.red} strokeWidth="5" strokeLinecap="round" />
      <rect x="47" y="36" width="16" height="16" rx="4" fill={C.brass} stroke={C.ink} strokeWidth="2.5" />
      <rect x="6" y="48" width="98" height="94" rx="12" fill={C.card} {...S} />
      <rect x="38" y="56" width="34" height="7" rx="3.5" fill={C.paper} stroke={C.ink} strokeWidth="2" />
      <g strokeWidth="8" strokeLinecap="round">
        <path d="M44 74 L30 86" stroke="#F2B21B" /><path d="M30 86 L44 98" stroke="#2E9E62" />
        <path d="M66 74 L80 86" stroke="#4B87E8" /><path d="M80 86 L66 98" stroke="#D9473B" />
      </g>
      <rect x="22" y="110" width="66" height="9" rx="4.5" fill={C.ink} />
      <rect x="32" y="126" width="46" height="6" rx="3" fill={C.dust} />
    </svg>
  ) },
  book: { drop: 80, svg: (
    <svg width="130" height="96" viewBox="0 0 130 96" role="img" aria-label="Open book keychain">
      <path d="M6 18 Q36 6 65 20 Q94 6 124 18 V88 Q94 78 65 90 Q36 78 6 88 Z" fill="#2B4C8C" {...S} />
      <path d="M12 16 Q38 6 65 18 V82 Q38 72 12 80 Z" fill={C.card} stroke={C.ink} strokeWidth="2.5" />
      <path d="M118 16 Q92 6 65 18 V82 Q92 72 118 80 Z" fill={C.card} stroke={C.ink} strokeWidth="2.5" />
      <g stroke={C.dust} strokeWidth="2" strokeLinecap="round" fill="none">
        <path d="M22 30 Q40 25 56 31" /><path d="M22 42 Q40 37 56 43" /><path d="M22 54 Q40 49 56 55" />
        <path d="M74 31 Q90 25 108 30" /><path d="M74 43 Q90 37 108 42" />
      </g>
      <path d="M100 4 V30 l-6 -5 l-6 5 V8" fill={C.red} stroke={C.ink} strokeWidth="2" />
    </svg>
  ) },
  camera: { drop: 66, svg: (
    <svg width="132" height="100" viewBox="0 0 132 100" role="img" aria-label="Camera charm">
      <path d="M40 18 l8 -12 h36 l8 12 z" fill={C.inkSoft} stroke={C.ink} strokeWidth="3" strokeLinejoin="round" />
      <rect x="4" y="18" width="124" height="78" rx="12" fill={C.red} {...S} />
      <rect x="4" y="38" width="124" height="34" fill="#A8322C" />
      <rect x="4" y="18" width="124" height="78" rx="12" fill="none" {...S} />
      <circle cx="66" cy="57" r="27" fill={C.card} {...S} />
      <circle cx="66" cy="57" r="18" fill={C.ink} />
      <circle cx="66" cy="57" r="10" fill="#2B4C8C" />
      <circle cx="60" cy="51" r="4" fill={C.card} opacity="0.85" />
      <rect x="100" y="26" width="18" height="10" rx="2" fill={C.gold} stroke={C.ink} strokeWidth="2" />
      <circle cx="20" cy="30" r="4" fill={C.ink} />
    </svg>
  ) },
  meditation: { drop: 50, svg: (
    <svg width="134" height="134" viewBox="0 0 134 134" role="img" aria-label="Meditation keychain: meditating by the mountains">
      <defs><clipPath id="medBadge"><circle cx="67" cy="67" r="58" /></clipPath></defs>
      <circle cx="67" cy="67" r="62" fill={C.card} stroke={C.ink} strokeWidth="3" />
      <g clipPath="url(#medBadge)">
        <rect width="134" height="134" fill="#FBF1DC" />
        <ellipse cx="38" cy="22" rx="22" ry="5" fill="#E9A3B5" />
        <ellipse cx="84" cy="30" rx="18" ry="4.5" fill="#E9A3B5" />
        <circle cx="104" cy="44" r="10" fill={C.gold} />
        <path d="M-4 84 L28 38 L42 56 L58 30 L86 72 L104 56 L140 84 Z" fill="#3E6A9A" stroke={C.ink} strokeWidth="2" strokeLinejoin="round" />
        <path d="M22 47 L28 38 L34 46 L30 44 Z M52 39 L58 30 L64 40 L60 37 Z" fill={C.card} />
        <path d="M-4 92 Q34 70 70 86 T140 82 V140 H-4 Z" fill="#6FA86A" stroke={C.ink} strokeWidth="2" />
        <path d="M100 88 H140 V96 H100 Z" fill="#8FC1D6" />
        <path d="M16 90 l5 -18 l5 18 z M24 92 l4 -13 l4 13 z" fill={C.matcha} />
        {/* her */}
        <path d="M38 118 Q67 96 96 118 Q67 128 38 118 Z" fill="#E7A0B8" stroke={C.ink} strokeWidth="2.2" strokeLinejoin="round" />
        <path d="M54 106 Q52 86 60 80 H74 Q82 86 80 106 Z" fill={C.card} stroke={C.ink} strokeWidth="2.2" strokeLinejoin="round" />
        <path d="M56 90 Q46 100 44 108 M78 90 Q88 100 90 108" fill="none" stroke={C.card} strokeWidth="6" strokeLinecap="round" />
        <path d="M56 90 Q46 100 44 108 M78 90 Q88 100 90 108" fill="none" stroke={C.ink} strokeWidth="1.6" strokeLinecap="round" strokeDasharray="0" opacity="0.35" />
        <circle cx="43" cy="109" r="3" fill="#E8B48E" stroke={C.ink} strokeWidth="1.4" />
        <circle cx="91" cy="109" r="3" fill="#E8B48E" stroke={C.ink} strokeWidth="1.4" />
        <path d="M64 76 h6 v6 h-6 z" fill="#E8B48E" />
        <circle cx="67" cy="66" r="11" fill="#E8B48E" stroke={C.ink} strokeWidth="2" />
        <path d="M56 65 Q57 53 67 53 Q77 53 78 65 Q74 59 67 59 Q60 59 56 65 Z" fill="#7A4A2E" stroke={C.ink} strokeWidth="1.6" strokeLinejoin="round" />
        <circle cx="67" cy="49" r="5.5" fill="#7A4A2E" stroke={C.ink} strokeWidth="1.6" />
        <path d="M61 67 q2 2 4 0 M69 67 q2 2 4 0" fill="none" stroke={C.ink} strokeWidth="1.4" strokeLinecap="round" />
        <circle cx="60.5" cy="71" r="2" fill="#E99AA0" /><circle cx="73.5" cy="71" r="2" fill="#E99AA0" />
      </g>
      <circle cx="67" cy="67" r="58" fill="none" stroke={C.ink} strokeWidth="2" />
    </svg>
  ) },
};

const Ring = ({ drop }) => (
  <svg width="40" height={drop} viewBox={`0 0 40 ${drop}`} aria-hidden="true" style={{ width: 40, height: drop, flexShrink: 0 }}>
    <circle cx="20" cy="10" r="9" fill="none" stroke={C.brass} strokeWidth="3" />
    <path d={`M20 19 V${drop}`} stroke={C.dust} strokeWidth="2" strokeDasharray="4 3" />
  </svg>
);

const reduced = () => typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

/* A charm on a spring: a push sends it up to ~180°, then it rings down and settles */
const Charm = ({ c, i, active, onPush }) => {
  const el = useRef(null);
  const raf = useRef(0);
  const [swinging, setSwinging] = useState(false);
  useEffect(() => () => cancelAnimationFrame(raf.current), []);

  const push = () => {
    onPush();
    if (reduced() || !el.current) return;
    cancelAnimationFrame(raf.current);
    const dir = i % 2 ? -1 : 1;
    const amp = 281 * dir;           // peak ≈ 180° once damping kicks in
    const beta = 2.2, w = 6.98;      // damping, angular frequency (≈0.9s per swing)
    const t0 = performance.now();
    setSwinging(true);
    const step = (now) => {
      const t = (now - t0) / 1000;
      if (t > 2.8) { el.current.style.transform = 'rotate(0deg)'; setSwinging(false); return; }
      el.current.style.transform = `rotate(${amp * Math.exp(-beta * t) * Math.sin(w * t)}deg)`;
      raf.current = requestAnimationFrame(step);
    };
    raf.current = requestAnimationFrame(step);
  };

  return (
    <div style={{ position: 'relative', zIndex: swinging ? 5 : 1, flex: '0 1 150px', minWidth: 0, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <span aria-hidden="true" style={{ width: 14, height: 14, marginTop: -4, borderRadius: '50%', background: C.brass, border: `2px solid ${C.ink}` }} />
      <button type="button" className="charm-btn" onClick={push} aria-pressed={active} aria-controls="charm-story"
        aria-label={`${c.label} charm. Push it to read its story`}
        style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '100%', marginTop: -6 }}>
        <span ref={el} className={swinging ? '' : 'charm-idle'} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '100%', transformOrigin: '50% 10px', willChange: 'transform' }}>
          <Ring drop={ART[c.id].drop} />
          <span className="charm-art" style={{ width: '100%', display: 'flex', justifyContent: 'center' }}>{ART[c.id].svg}</span>
        </span>
        <span style={{
          marginTop: 12, fontFamily: F.body, fontStyle: 'italic', fontSize: 'clamp(15px, 2.4vw, 21px)',
          padding: '0 8px', borderRadius: 999, background: active ? C.gold : 'transparent', transition: 'background .3s',
        }}>{c.label}</span>
      </button>
    </div>
  );
};

/* The Camera charm opens a little darkroom: a fan of prints that spreads when you reach for it */
const DarkroomTeaser = ({ c }) => {
  const picks = DARKROOM.teaser.picks;
  const mid = (picks.length - 1) / 2;
  return (
    <a href="#/darkroom" className="dr-teaser" aria-label={`${DARKROOM.teaser.cta}: ${c.text}`}>
      <span aria-hidden="true" className="dr-safelight" />
      <span className="dr-fan" aria-hidden="true">
        {picks.map((src, i) => (
          <span key={src} className="dr-fan-print" style={{ '--o': i - mid, '--d': `${i * 140}ms`, zIndex: 10 - Math.abs(Math.round(i - mid)) }}>
            <img src={src} alt="" />
          </span>
        ))}
      </span>
      <span className="dr-teaser-text">
        <span style={{ fontFamily: F.label, fontSize: 11, fontWeight: 600, letterSpacing: '0.2em', color: C.red }}>THE DARKROOM</span>
        <span style={{ fontFamily: F.body, fontStyle: 'italic', fontSize: 'clamp(24px, 3vw, 32px)', lineHeight: 1.2, color: C.paper }}>{c.text}</span>
        <span className="dr-teaser-cta">{DARKROOM.teaser.cta}
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M4 12h15M13 6l6 6-6 6" /></svg>
        </span>
      </span>
    </a>
  );
};

/* What a charm says once it settles: prints from its roll, a paper note, or the Camera's darkroom */
const Story = ({ c }) => {
  if (c.kind === 'darkroom') return <DarkroomTeaser c={c} />;
  if (c.kind === 'roll') return <RollPeek c={c} />;
  if (c.kind === 'note') {
    return (
      <div style={{ display: 'flex', justifyContent: 'center' }}>
        <div style={{ position: 'relative', maxWidth: 560, transform: 'rotate(-1deg)' }}>
          <span aria-hidden="true" style={{ position: 'absolute', top: -10, left: '50%', marginLeft: -26, width: 52, height: 18, background: 'rgba(237,190,92,0.75)' }} />
          <div style={{
            background: C.card, border: `2px solid ${C.ink}`, borderRadius: R.md, padding: '28px 28px 24px',
            backgroundImage: `repeating-linear-gradient(0deg, transparent 0 35px, ${C.glass} 35px 36px)`,
          }}>
            <span style={{ fontFamily: F.label, fontSize: 11, fontWeight: 600, letterSpacing: '0.2em', color: C.muted, textTransform: 'uppercase' }}>{c.noteTitle}</span>
            <p style={{ margin: '8px 0 0', fontFamily: F.hand, fontSize: 21, lineHeight: '36px' }}>{c.text}</p>
          </div>
        </div>
      </div>
    );
  }
  return (
    <p style={{ margin: '0 auto', maxWidth: 760, textAlign: 'center', fontFamily: F.body, fontStyle: 'italic', fontSize: 'clamp(22px, 3vw, 32px)', lineHeight: 1.4 }}>
      <span className="hl">{c.text}</span>
    </p>
  );
};

/* phones get two racks of three so six charms keep their size */
const useNarrow = () => {
  const q = '(max-width: 560px)';
  const [narrow, setNarrow] = useState(() => typeof window !== 'undefined' && !!window.matchMedia?.(q).matches);
  useEffect(() => {
    const m = window.matchMedia?.(q);
    if (!m) return undefined;
    const h = () => setNarrow(m.matches);
    m.addEventListener('change', h);
    return () => m.removeEventListener('change', h);
  }, []);
  return narrow;
};

const Bar = () => (
  <div style={{ position: 'relative', height: 22, borderRadius: R.pill, border: `2.5px solid ${C.ink}`, background: `linear-gradient(180deg, #B8844F, ${C.oak} 60%, ${C.oakDark})`, boxShadow: `0 4px 0 ${C.ink}` }}>
    <span aria-hidden="true" style={{ position: 'absolute', left: 14, top: 5, width: 8, height: 8, borderRadius: '50%', background: C.brass, border: `1.5px solid ${C.ink}` }} />
    <span aria-hidden="true" style={{ position: 'absolute', right: 14, top: 5, width: 8, height: 8, borderRadius: '50%', background: C.brass, border: `1.5px solid ${C.ink}` }} />
  </div>
);

export const About = () => {
  const ref = useRef(null);
  const narrow = useNarrow();
  const rows = narrow ? [A.charms.slice(0, 3), A.charms.slice(3)] : [A.charms];
  const [active, setActive] = useState(null);
  const [shown, setShown] = useState(null);
  const timer = useRef(0);
  useLinger(ref, 'linger-about', 'About me');
  useEffect(() => () => clearTimeout(timer.current), []);

  const push = (c) => {
    setActive(c.id);
    note(`charm-${c.id}`, `${c.label} charm`);
    clearTimeout(timer.current);
    if (reduced()) { setShown(c.id); return; }
    setShown(null);
    timer.current = setTimeout(() => setShown(c.id), 1100); // let it ring down first
  };
  const story = A.charms.find((c) => c.id === shown);

  return (
    <section id="about" ref={ref} style={{ position: 'relative', padding: '96px 24px 88px', color: C.ink }}>
      <Scallop color={C.gold} />
      <div style={{ maxWidth: 1240, margin: '0 auto' }}>
      <Reveal>
        <SectionLabel n="04">{A.label}</SectionLabel>
        <BigTitle>{A.title}</BigTitle>
      </Reveal>

      {/* the oak rack (two on phones) */}
      {rows.map((row, r) => (
        <div key={r} style={{ marginTop: r ? 40 : 'clamp(72px, 9vw, 110px)' }}>
          <Bar />
          <div style={{ display: 'flex', justifyContent: 'space-around', gap: 'clamp(4px, 1.5vw, 20px)', padding: '0 clamp(0px, 2vw, 24px)' }}>
            {row.map((c) => {
              const i = A.charms.indexOf(c);
              return <Charm key={c.id} c={c} i={i} active={active === c.id} onPush={() => push(c)} />;
            })}
          </div>
        </div>
      ))}

      <div id="charm-story" aria-live="polite" style={{ marginTop: 56 }}>
        {story && <div key={story.id} className="pop"><Story c={story} /></div>}
      </div>

      <div style={{ marginTop: 56, display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'center', gap: '8px 40px', textAlign: 'center' }}>
        <ArrowLink href="#/lab" gap={18} style={{ fontSize: 12 }}>{A.lab.label}</ArrowLink>
        <ArrowLink href="#/darkroom" gap={18} style={{ fontSize: 12 }}>{A.darkroom.label}</ArrowLink>
      </div>
      </div>
    </section>
  );
};
