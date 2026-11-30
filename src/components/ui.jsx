import React, { useEffect, useRef, useState } from 'react';
import { C, F } from '../theme';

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

/* Brass plaque with the skills, readable before any click */
export const BrassLabel = ({ items, style = {} }) => (
  <div className="brass" style={{
    position: 'relative', display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'center', gap: '4px 0',
    padding: '9px 30px', borderRadius: 6, border: `2px solid ${C.ink}`, color: C.ink,
    fontFamily: F.label, fontSize: 11, fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', ...style,
  }}>
    <span className="screw" style={{ left: 9 }} aria-hidden="true" />
    {items.map((x, i) => (
      <span key={x} style={{ whiteSpace: 'nowrap' }}>{i > 0 && <span aria-hidden="true" style={{ margin: '0 9px', opacity: 0.55 }}>·</span>}{x}</span>
    ))}
    <span className="screw" style={{ right: 9 }} aria-hidden="true" />
  </div>
);

/* Little paper tag on a string: "What this shows: Leadership" */
export const ShowsTag = ({ label, value, line, style = {} }) => (
  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', ...style }}>
    <svg width="2" height="22" aria-hidden="true"><line x1="1" y1="0" x2="1" y2="22" stroke={C.brass} strokeWidth="2" strokeDasharray="3 3" /></svg>
    <div style={{
      position: 'relative', background: C.sand, color: C.ink, border: `2px solid ${C.ink}`, borderRadius: '14px 14px 6px 6px',
      padding: '16px 18px 12px', textAlign: 'center', maxWidth: 300, transform: 'rotate(-1.5deg)',
    }}>
      <span aria-hidden="true" style={{ position: 'absolute', top: 5, left: '50%', marginLeft: -5, width: 10, height: 10, borderRadius: '50%', background: C.paper, border: `2px solid ${C.ink}` }} />
      <span style={{ display: 'block', fontFamily: F.label, fontSize: 10, fontWeight: 700, letterSpacing: '0.18em', textTransform: 'uppercase', color: C.matcha, marginTop: 4 }}>{label}</span>
      <span style={{ display: 'block', fontFamily: F.display, fontSize: 22, lineHeight: 1.15, marginTop: 2 }}>{value}</span>
      {line && <span style={{ display: 'block', fontFamily: F.hand, fontSize: 21, lineHeight: 1.15, marginTop: 4 }}>{line}</span>}
    </div>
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
.screw { position: absolute; top: 50%; width: 8px; height: 8px; margin-top: -4px; border-radius: 50%; background: radial-gradient(circle at 35% 35%, #F4E3AE, #8C6A26); border: 1px solid ${C.ink}; }
.screw::after { content: ''; position: absolute; left: 1px; right: 1px; top: 50%; height: 1px; background: ${C.ink}; transform: rotate(-35deg); }

@keyframes doorL { from { transform: rotateY(0) } to { transform: rotateY(-112deg) } }
@keyframes doorR { from { transform: rotateY(0) } to { transform: rotateY(112deg) } }
@keyframes swing { 0% { rotate: -5deg } 50% { rotate: 5deg } 100% { rotate: -5deg } }
@keyframes rise  { from { opacity: 0; translate: 0 14px } to { opacity: 1; translate: 0 0 } }
@keyframes printLine { from { opacity: 0; clip-path: inset(0 0 100% 0); } to { opacity: 1; clip-path: inset(0 0 0 0); } }
@keyframes pop { from { opacity: 0; transform: translateY(10px) scale(.98) } to { opacity: 1; transform: none } }
.door-l { transform-origin: left center;  animation: doorL 1.8s cubic-bezier(.65,.05,.25,1) .6s forwards; }
.door-r { transform-origin: right center; animation: doorR 1.8s cubic-bezier(.65,.05,.25,1) .6s forwards; }
.sign   { transform-origin: top center; animation: swing 3.4s ease-in-out infinite; }
.after-doors { opacity: 0; animation: rise .9s ease-out 1.7s forwards; }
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
  .polaroid { position: relative !important; right: auto !important; bottom: auto !important; margin-top: 28px; order: 2; }
}
@media (max-width: 640px) { .hide-sm { display: none; } }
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
