import React, { useEffect, useRef, useState } from 'react';
import { C, F, R } from '../theme';

/* Fade-up on scroll (kept from the old site) */
export const Reveal = ({ children, delay = 0, style = {} }) => {
  const ref = useRef(null);
  const [vis, setVis] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVis(true); }, { threshold: 0.1 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return (
    <div ref={ref} className="reveal-on-scroll" style={{
      opacity: vis ? 1 : 0,
      transform: vis ? 'translateY(0)' : 'translateY(24px)',
      transition: `opacity .7s ease ${delay}ms, transform .7s ease ${delay}ms`,
      ...style,
    }}>{children}</div>
  );
};

/* "01 · KEYCHAINS · WHO I AM" */
export const SectionLabel = ({ n, children, light = false }) => (
  <div style={{
    display: 'flex', alignItems: 'center', gap: 12,
    fontFamily: F.label, fontSize: 12, fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase',
    color: light ? C.paper : C.ink,
  }}>
    <span style={{
      width: 32, height: 32, borderRadius: '50%', border: `1.5px solid ${light ? C.paper : C.ink}`,
      display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontSize: 11,
    }}>{n}</span>
    {children}
  </div>
);

export const BigTitle = ({ children, style = {} }) => (
  <h2 style={{
    margin: '20px 0 0', fontFamily: F.display, fontWeight: 400,
    fontSize: 'clamp(52px, 8vw, 104px)', lineHeight: 0.95, letterSpacing: '-0.02em', ...style,
  }}>{children}</h2>
);

export const Arrow = ({ size = 18, diagonal = false }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
    {diagonal ? <path d="M7 17L17 7M8 7h9v9" /> : <path d="M4 12h15M13 6l6 6-6 6" />}
  </svg>
);

/* The "Step inside →" style link used everywhere */
export const ArrowLink = ({ href, children, gap = 40, diagonal = false, external = false, style = {} }) => (
  <a
    href={href}
    className="arrow-link"
    {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
    style={{
      display: 'inline-flex', alignItems: 'center', gap, minHeight: 44,
      borderBottom: `1.5px solid currentColor`, textDecoration: 'none', color: 'inherit',
      fontFamily: F.label, fontSize: 13, fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase',
      ...style,
    }}
  >
    {children}<Arrow size={16} diagonal={diagonal} />
  </a>
);

/* Yellow pill button (Resume) */
export const PillButton = ({ href, children }) => (
  <a href={href} target="_blank" rel="noreferrer" style={{
    display: 'inline-flex', alignItems: 'center', gap: 8, minHeight: 44, padding: '0 18px',
    borderRadius: 999, background: C.gold, border: `1.5px solid ${C.ink}`, boxShadow: `3px 3px 0 ${C.ink}`,
    color: C.ink, textDecoration: 'none',
    fontFamily: F.label, fontSize: 12, fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase',
  }}>
    {children}<Arrow size={14} diagonal />
  </a>
);

/* Image that hides itself and shows a tinted block if the file is missing */
export const Photo = ({ src, alt, tint = C.sageDim, style = {} }) => {
  const [broken, setBroken] = useState(false);
  return (
    <div style={{ background: tint, overflow: 'hidden', ...style }}>
      {!broken && (
        <img src={src} alt={alt} loading="lazy" onError={() => setBroken(true)}
          style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
      )}
    </div>
  );
};

/* The awning's scalloped edge, repeated at the top of every section in the previous room's color */
export const Scallop = ({ color, rim = C.ink }) => (
  <div aria-hidden="true" style={{
    position: 'absolute', left: 0, right: 0, top: 0, height: 22, pointerEvents: 'none', zIndex: 1,
    background: `radial-gradient(circle at 50% 0, ${color} 0 18.5px, ${rim} 19px 21.5px, transparent 22px) 0 0 / 44px 22px repeat-x`,
  }} />
);

/* Brass plaque with the skills, readable before any click */
export const BrassLabel = ({ items, style = {} }) => (
  <div className="brass" style={{
    position: 'relative', display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'center', gap: '4px 0',
    padding: '9px 30px', borderRadius: R.pill, border: `2px solid ${C.ink}`, color: C.ink,
    fontFamily: F.label, fontSize: 11, fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', ...style,
  }}>
    <span className="screw" style={{ left: 13 }} aria-hidden="true" />
    {items.map((x) => (
      <span key={x} style={{ whiteSpace: 'nowrap', display: 'inline-flex', alignItems: 'center', gap: 7, margin: '0 8px' }}>
        <span aria-hidden="true" style={{ width: 4, height: 4, borderRadius: '50%', background: C.ink, opacity: 0.6 }} />{x}
      </span>
    ))}
    <span className="screw" style={{ right: 13 }} aria-hidden="true" />
  </div>
);

/* Quiescent cover, drawn as vectors so it stays sharp at any size (the old logo file was 203px) */
export const QuiescentMark = ({ size = 160, color = C.ink, inner = '#E4EFDC' }) => (
  <svg viewBox="0 0 200 200" role="img" aria-label="Quiescent logo" style={{ width: size, height: size, flexShrink: 0 }}>
    <g fill={color}>
      <ellipse cx="100" cy="40" rx="13" ry="15" />
      <ellipse cx="52" cy="62" rx="12" ry="19" transform="rotate(-42 52 62)" />
      <ellipse cx="148" cy="62" rx="12" ry="19" transform="rotate(42 148 62)" />
      <ellipse cx="52" cy="148" rx="12" ry="19" transform="rotate(42 52 148)" />
      <path d="M118 140 L170 182 L132 160 Z" />
      <circle cx="100" cy="104" r="62" />
    </g>
    <circle cx="100" cy="104" r="40" fill={inner} />
    <g fill="none" stroke={color} strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M72 100 Q86 89 100 103 Q114 89 128 100" />
      <path d="M72 114 Q86 103 100 117 Q114 103 128 114" />
      <path d="M100 103 V117" />
    </g>
  </svg>
);

export const QuiescentCover = ({ height = 240, compact = false, style = {} }) => (
  <div style={{
    height, position: 'relative', overflow: 'hidden', background: '#CFE3C6', color: C.ink,
    display: 'flex', alignItems: 'center', justifyContent: 'center', gap: compact ? 14 : 'clamp(16px, 3vw, 36px)', flexWrap: 'wrap', padding: 16, ...style,
  }}>
    <svg aria-hidden="true" width="100%" height="100%" style={{ position: 'absolute', inset: 0, opacity: 0.35 }}>
      <defs><pattern id="qlines" width="28" height="28" patternUnits="userSpaceOnUse"><path d="M0 27.5 H28" stroke="#9DC09A" strokeWidth="1" /></pattern></defs>
      <rect width="100%" height="100%" fill="url(#qlines)" />
    </svg>
    <span style={{ position: 'relative', display: 'flex' }}><QuiescentMark size={typeof height === 'number' ? Math.min(compact ? 110 : 170, height * (compact ? 0.62 : 0.66)) : (compact ? 110 : 'clamp(110px, 14vw, 170px)')} /></span>
    {!compact && (
      <span style={{ position: 'relative', display: 'flex', flexDirection: 'column', gap: 4 }}>
        <span style={{ fontFamily: F.display, fontSize: 'clamp(34px, 4.6vw, 58px)', lineHeight: 1 }}>Quiescent</span>
        <span style={{ fontFamily: F.body, fontStyle: 'italic', fontSize: 'clamp(15px, 1.6vw, 19px)', color: C.inkSoft }}>Turn world knowledge into your own.</span>
      </span>
    )}
  </div>
);

/* "← Back to the shop" */
export const BackLink = ({ href, children, light = false }) => (
  <a href={href} className="arrow-link back-link" style={{
    display: 'inline-flex', alignItems: 'center', gap: 10, minHeight: 44, textDecoration: 'none', color: light ? C.paper : C.ink,
    fontFamily: F.label, fontSize: 12, fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase',
  }}>
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M20 12H5M11 6l-6 6 6 6" /></svg>
    {children}
  </a>
);

/* Global CSS: fonts, animations, hover states, mobile tweaks */
export const GLOBAL_CSS = `
* { box-sizing: border-box; }
html { scroll-behavior: smooth; }
body { margin: 0; background: ${C.paper}; }
::selection { background: ${C.gold}; }
a { color: inherit; }
section[id] { scroll-margin-top: 60px; }
:focus-visible { outline: 3px solid ${C.gold}; outline-offset: 3px; }
.awning { background: repeating-linear-gradient(90deg, ${C.red} 0 44px, ${C.card} 44px 88px, ${C.sky} 88px 132px, ${C.card} 132px 176px); }
.airmail { background: repeating-linear-gradient(135deg, ${C.red} 0 14px, ${C.card} 14px 24px, ${C.sky} 24px 38px, ${C.card} 38px 48px); }
.hl { background: ${C.gold}; color: ${C.ink}; padding: 1px 6px; box-decoration-break: clone; -webkit-box-decoration-break: clone; }
.brass { background: linear-gradient(180deg, ${C.brassHi} 0%, ${C.brass} 55%, #B08A38 100%); box-shadow: inset 0 1px 0 rgba(255,255,255,.55), 0 3px 0 ${C.ink}; }
.screw { position: absolute; top: 50%;  width: 8px; height: 8px; margin-top: -4px; border-radius: 50%; background: radial-gradient(circle at 35% 35%, #F4E3AE, #8C6A26); border: 1px solid ${C.ink}; }
.screw::after { content: ''; position: absolute; left: 1px; right: 1px; top: 50%; height: 1px; background: ${C.ink}; transform: rotate(-35deg); }

@keyframes doorL { from { transform: rotateY(0) } to { transform: rotateY(-112deg) } }
@keyframes doorR { from { transform: rotateY(0) } to { transform: rotateY(112deg) } }
@keyframes swing { 0% { rotate: -5deg } 50% { rotate: 5deg } 100% { rotate: -5deg } }
@keyframes rise  { from { opacity: 0; translate: 0 14px } to { opacity: 1; translate: 0 0 } }
@keyframes printLine { from { opacity: 0; clip-path: inset(0 0 100% 0); } to { opacity: 1; clip-path: inset(0 0 0 0); } }
@keyframes pop { from { opacity: 0; transform: translateY(10px) scale(.98) } to { opacity: 1; transform: none } }
.door-l { transform-origin: left center;  animation: doorL 1.3s cubic-bezier(.65,.05,.25,1) .15s forwards; }
.door-r { transform-origin: right center; animation: doorR 1.3s cubic-bezier(.65,.05,.25,1) .15s forwards; }
.sign   { transform-origin: top center; animation: swing 3.4s ease-in-out infinite; }
.after-doors { opacity: 0; animation: rise .6s ease-out .45s forwards; }
.sign:hover > div { background: #B23730; }
.arrow-link svg { transition: translate .25s; }
.arrow-link:hover svg { translate: 4px 0; }
.back-link:hover svg { translate: -4px 0; }
.nav-links a:hover { color: ${C.matcha}; }
.float-resume { transition: opacity .3s, translate .3s; }
.pop { animation: pop .35s ease-out both; }

/* featured: the room dims, the spotlight comes up */
.stage { transition: background-color 1.4s ease; }
.spot { transition: opacity 1.6s ease .2s; }
.frame-dim { filter: brightness(.82) saturate(.9); transition: filter .4s, translate .4s; }
.frame-dim:hover, .frame-dim:focus-within { filter: none; translate: 0 -4px; }
.read-btn:hover { background: ${C.ink} !important; color: ${C.gold} !important; }

/* experience: prints on a string */
.string-row::-webkit-scrollbar { height: 8px; }
.string-row::-webkit-scrollbar-thumb { background: ${C.dust}; border-radius: 4px; }
.print { transition: translate .3s ease, rotate .3s ease, box-shadow .3s ease; }
.print:hover, .print:focus-visible, .print[aria-expanded="true"] { translate: 0 -12px; rotate: 0deg !important; box-shadow: 0 22px 30px rgba(15,32,56,.22) !important; }

/* projects: notion-style tabs + magnets */
.tab { transition: background .2s, color .2s; }
.tab:hover { background: rgba(15,32,56,.07); }
.magnet { transition: translate .25s, rotate .25s, box-shadow .25s; cursor: pointer; }
.magnet:hover, .magnet:focus-visible { translate: 0 -6px; rotate: 0deg !important; box-shadow: 9px 11px 0 ${C.ink} !important; }

/* about: charms */
.charm-btn { background: none; border: none; padding: 0; font: inherit; color: inherit; cursor: pointer; }
.charm-idle:hover { animation: swing 1.4s ease-in-out infinite; }
.charm-art svg { width: 100%; max-width: 134px; height: auto; }

/* book stack (lab) */
.dish { width: 180px; }

/* receipt */
.r-line { animation: printLine .28s steps(4, end) both; }
.r-link:hover { background: ${C.gold}; }

@media (max-width: 860px) {
  .nav-links .nav-text { display: none; }
  .polaroid { position: relative !important; right: auto !important; bottom: auto !important; top: auto !important; margin-top: 28px; order: 2; }
}
@media (max-width: 640px) { .pipe-agents { flex-direction: column; } .pipe-arrow { justify-content: center; transform: rotate(90deg); } .hide-sm { display: none; } .org-bar, .org-stem { display: none !important; } .org-kids { margin-top: 0; } .org-kids { grid-template-columns: repeat(2, 1fr) !important; } .org-kids > :last-child:nth-child(odd) { grid-column: 1 / -1; } }
@media (max-width: 480px) { .dish { width: 146px; } }
@media (prefers-reduced-motion: reduce) {
  html { scroll-behavior: auto; }
  .door-l, .door-r { display: none; }
  .sign, .charm-idle:hover { animation: none; }
  .after-doors { opacity: 1; animation: none; }
  .reveal-on-scroll { opacity: 1 !important; transform: none !important; }
  .r-line, .pop { animation: none; }
}
`;
