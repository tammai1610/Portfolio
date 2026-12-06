import React, { useRef, useState } from 'react';
import { C, F, R, arch } from '../theme';
import { EXPERIENCE as X } from '../data';
import { SectionLabel, BigTitle, Reveal, Photo, ArrowLink, Scallop, QuiescentCover } from './ui';
import { LetterCards } from './Letters';
import { note, useLinger } from '../track';

const TILT = ['-2.5deg', '1.8deg', '-1.2deg', '2.4deg', '-1.6deg'];
const DROP = [16, 30, 38, 30, 14]; // how far each print hangs below the string, following its sag

/* Wooden clothespin */
const Pin = () => (
  <svg width="22" height="46" viewBox="0 0 22 46" aria-hidden="true" style={{ position: 'absolute', top: -30, left: '50%', marginLeft: -11, zIndex: 2 }}>
    <rect x="3" y="1" width="16" height="44" rx="3" fill="#D9B27C" stroke={C.ink} strokeWidth="2" />
    <line x1="11" y1="4" x2="11" y2="42" stroke={C.ink} strokeWidth="1.5" />
    <circle cx="11" cy="18" r="3" fill={C.inkSoft} />
  </svg>
);

const Print = ({ p, i, open, onToggle }) => (
  <button type="button" className="print" aria-expanded={open} aria-controls="print-back"
    onClick={onToggle} aria-label={`${p.role}, ${p.company}, ${p.dates}. ${open ? 'Close' : 'Open'} details`}
    style={{
      position: 'relative', width: 250, flexShrink: 0, marginTop: DROP[i % 5], rotate: TILT[i % 5], cursor: 'pointer', textAlign: 'left',
      background: C.card, color: C.ink, border: `1.5px solid ${open ? C.red : C.ink}`, borderRadius: R.md, padding: '12px 12px 16px', font: 'inherit',
      boxShadow: '0 10px 18px rgba(15,32,56,0.16)', transformOrigin: 'top center',
      outline: open ? `3px solid ${C.gold}` : 'none',
    }}>
    <Pin />
    {p.photo === 'quiescent'
      ? <QuiescentCover height={180} compact style={{ borderRadius: arch('113px', R.xs) }} />
      : <Photo src={p.photo} alt="" style={{ height: 180, borderRadius: arch('113px', R.xs) }} />}
    <span style={{ display: 'block', marginTop: 12, fontFamily: F.display, fontSize: 22, lineHeight: 1.1 }}>{p.role}</span>
    <span style={{ display: 'block', marginTop: 5, fontFamily: F.label, fontSize: 13, fontWeight: 600, lineHeight: 1.3, color: C.inkSoft }}>{p.company}</span>
    <span style={{ display: 'block', marginTop: 6, fontFamily: F.label, fontSize: 10, fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: C.matcha }}>{p.dates}</span>
  </button>
);

const List = ({ title, items, dot }) => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
    <span style={{ fontFamily: F.label, fontSize: 11, fontWeight: 700, letterSpacing: '0.16em', textTransform: 'uppercase', color: C.matcha }}>{title}</span>
    <ul style={{ margin: 0, padding: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 8 }}>
      {items.map((x) => (
        <li key={x} style={{ display: 'flex', gap: 10, alignItems: 'baseline', fontFamily: F.body, fontSize: 18, lineHeight: 1.45 }}>
          <span aria-hidden="true" style={{ flexShrink: 0, width: 8, height: 8, borderRadius: '50%', background: dot === 'sq' ? C.gold : C.red, border: dot === 'sq' ? `1px solid ${C.ink}` : 'none', transform: 'translateY(-1px)' }} />{x}
        </li>
      ))}
    </ul>
  </div>
);

/* The back of the print: what I did and the impact */
const Back = ({ p, onClose }) => (
  <div id="print-back" key={p.id} className="pop" role="region" aria-label={`${p.company} details`} style={{
    marginTop: 40, background: C.card, border: `2px solid ${C.ink}`, borderRadius: R.lg, boxShadow: `8px 8px 0 ${C.matcha}`,
    padding: 'clamp(22px, 3.5vw, 34px)', color: C.ink, position: 'relative',
  }}>
    <div style={{ paddingRight: 48 }}>
      <h3 style={{ margin: 0, fontFamily: F.display, fontWeight: 400, fontSize: 'clamp(30px, 4vw, 42px)', lineHeight: 1.05 }}>{p.role}</h3>
      <span style={{ display: 'block', marginTop: 8, fontFamily: F.label, fontSize: 13, fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: C.inkSoft }}>
        {p.company} <span style={{ color: C.matcha }}>· {p.dates}</span>
      </span>
    </div>
    <button type="button" onClick={onClose} aria-label="Close details" style={{
      position: 'absolute', top: 14, right: 14, width: 44, height: 44, borderRadius: '50%', border: `2px solid ${C.ink}`,
      background: C.paper, cursor: 'pointer', fontSize: 20, lineHeight: 1, color: C.ink,
    }}>×</button>
    <div style={{ marginTop: 24, display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))', gap: '28px 40px' }}>
      <List title={X.labels.resp} items={p.resp} />
      <List title={X.labels.impact} items={p.impact} dot="sq" />
    </div>
    {p.photos?.length > 0 && (
      <div style={{ marginTop: 28, display: 'flex', flexWrap: 'wrap', gap: 20 }}>
        {p.photos.map((ph, k) => (
          <figure key={ph.src} style={{
            margin: 0, width: 'min(190px, 42vw)', background: C.paper, padding: '8px 8px 10px', border: `1.5px solid ${C.ink}`, borderRadius: R.md,
            rotate: TILT[(k + 1) % 5], boxShadow: '0 8px 16px rgba(15,32,56,0.14)',
          }}>
            <Photo src={ph.src} alt={ph.caption} style={{ height: 'min(150px, 34vw)', borderRadius: R.sm }} />
            <figcaption style={{ marginTop: 6, fontFamily: F.hand, fontSize: 16, textAlign: 'center' }}>{ph.caption}</figcaption>
          </figure>
        ))}
      </div>
    )}
    {p.links.length > 0 && (
      <div style={{ marginTop: 24, display: 'flex', flexWrap: 'wrap', gap: '4px 28px' }}>
        {p.links.map((l) => {
          const internal = l.href.startsWith('#');
          return <ArrowLink key={l.label} href={l.href} external={!internal} diagonal={!internal} gap={14} style={{ fontSize: 12 }}>{l.label}</ArrowLink>;
        })}
      </div>
    )}
  </div>
);

export const Experience = () => {
  const ref = useRef(null);
  const [open, setOpen] = useState(null);
  useLinger(ref, 'linger-experience', 'Experience');
  const toggle = (p) => {
    setOpen((o) => (o === p.id ? null : p.id));
    note(`exp-${p.id}`, `${p.company} print`);
  };
  const current = X.prints.find((p) => p.id === open);

  return (
    <section id="experience" ref={ref} style={{ position: 'relative', padding: '96px 24px 96px', color: C.ink }}>
      <Scallop color={C.film} />
      <div style={{ maxWidth: 1240, margin: '0 auto' }}>
      <Reveal>
        <SectionLabel n="02">{X.label}</SectionLabel>
        <BigTitle>{X.title}</BigTitle>
      </Reveal>

      <Reveal style={{ marginTop: 40 }}>
        <div className="string-row" tabIndex={-1} style={{ overflowX: 'auto', overflowY: 'visible', margin: '0 -24px', padding: '0 24px 28px' }}>
          <div style={{ position: 'relative', width: 'max-content', minWidth: '100%', paddingTop: 40 }}>
            {/* the string */}
            <svg aria-hidden="true" width="100%" height="60" viewBox="0 0 100 60" preserveAspectRatio="none" style={{ position: 'absolute', left: 0, top: 0 }}>
              <path d="M0 8 Q 50 46 100 8" fill="none" stroke={C.oakDark} strokeWidth="2" vectorEffect="non-scaling-stroke" />
            </svg>
            <div style={{ display: 'flex', gap: 32, justifyContent: 'space-around', padding: '0 16px' }}>
              {X.prints.map((p, i) => <Print key={p.id} p={p} i={i} open={open === p.id} onToggle={() => toggle(p)} />)}
            </div>
          </div>
        </div>
      </Reveal>

      {current && <Back p={current} onClose={() => setOpen(null)} />}

      <div style={{ marginTop: 80 }}>
        <LetterCards letters={X.letters} />
      </div>
      </div>
    </section>
  );
};
