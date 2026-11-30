import React, { useRef, useState } from 'react';
import { C, F } from '../theme';
import { EXPERIENCE as X } from '../data';
import { SectionLabel, BigTitle, Reveal, Photo, ArrowLink } from './ui';
import { LetterCards } from './Letters';
import { note, useLinger } from '../track';

const TILT = ['-2.5deg', '1.8deg', '-1.2deg', '2.4deg'];
const DROP = [18, 34, 30, 14]; // how far each print hangs below the string, following its sag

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
    onClick={onToggle} aria-label={`${p.company}, ${p.role}, ${p.dates}. ${p.outcome}. ${open ? 'Close' : 'Open'} details`}
    style={{
      position: 'relative', width: 250, flexShrink: 0, marginTop: DROP[i % 4], rotate: TILT[i % 4], cursor: 'pointer', textAlign: 'left',
      background: C.card, color: C.ink, border: `1.5px solid ${open ? C.red : C.ink}`, padding: '12px 12px 14px', font: 'inherit',
      boxShadow: '0 10px 18px rgba(15,32,56,0.16)', transformOrigin: 'top center',
      outline: open ? `3px solid ${C.gold}` : 'none',
    }}>
    <Pin />
    <Photo src={p.photo} alt="" style={{ height: 170 }} />
    <span style={{ display: 'block', marginTop: 12, fontFamily: F.display, fontSize: 22, lineHeight: 1.1 }}>{p.company}</span>
    <span style={{ display: 'block', marginTop: 4, fontFamily: F.body, fontSize: 15, lineHeight: 1.3, color: C.inkSoft }}>{p.role}</span>
    <span style={{ display: 'block', marginTop: 6, fontFamily: F.label, fontSize: 10, fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: C.matcha }}>{p.dates}</span>
    <span style={{ display: 'block', marginTop: 10, paddingTop: 8, borderTop: `1px dashed ${C.sageDim}`, fontFamily: F.hand, fontSize: 23, lineHeight: 1.05, color: C.red }}>{p.outcome}</span>
  </button>
);

const List = ({ title, items, dot }) => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
    <span style={{ fontFamily: F.label, fontSize: 11, fontWeight: 700, letterSpacing: '0.16em', textTransform: 'uppercase', color: C.matcha }}>{title}</span>
    <ul style={{ margin: 0, padding: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 8 }}>
      {items.map((x) => (
        <li key={x} style={{ display: 'flex', gap: 10, alignItems: 'baseline', fontFamily: F.body, fontSize: 18, lineHeight: 1.45 }}>
          <span aria-hidden="true" style={{ flexShrink: 0, width: 8, height: 8, borderRadius: dot === 'sq' ? 2 : '50%', background: dot === 'sq' ? C.gold : C.red, border: dot === 'sq' ? `1px solid ${C.ink}` : 'none', transform: 'translateY(-1px)' }} />{x}
        </li>
      ))}
    </ul>
  </div>
);

/* The back of the print: responsibilities, impact, lesson */
const Back = ({ p, onClose }) => (
  <div id="print-back" key={p.id} className="pop" role="region" aria-label={`${p.company} details`} style={{
    marginTop: 40, background: C.card, border: `2px solid ${C.ink}`, borderRadius: 12, boxShadow: `8px 8px 0 ${C.matcha}`,
    padding: 'clamp(22px, 3.5vw, 34px)', color: C.ink, position: 'relative',
  }}>
    <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'baseline', gap: '6px 18px', paddingRight: 48 }}>
      <h3 style={{ margin: 0, fontFamily: F.display, fontWeight: 400, fontSize: 'clamp(30px, 4vw, 42px)', lineHeight: 1 }}>{p.company}</h3>
      <span style={{ fontFamily: F.body, fontSize: 18, color: C.inkSoft }}>{p.role} · {p.dates}</span>
    </div>
    <button type="button" onClick={onClose} aria-label="Close details" style={{
      position: 'absolute', top: 14, right: 14, width: 44, height: 44, borderRadius: '50%', border: `2px solid ${C.ink}`,
      background: C.paper, cursor: 'pointer', fontSize: 20, lineHeight: 1, color: C.ink,
    }}>×</button>
    <div style={{ marginTop: 24, display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))', gap: '28px 40px' }}>
      <List title={X.labels.resp} items={p.resp} />
      <List title={X.labels.impact} items={p.impact} dot="sq" />
      <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        <span style={{ fontFamily: F.label, fontSize: 11, fontWeight: 700, letterSpacing: '0.16em', textTransform: 'uppercase', color: C.matcha }}>{X.labels.lesson}</span>
        <p style={{ margin: 0, fontFamily: F.body, fontStyle: 'italic', fontSize: 22, lineHeight: 1.45 }}><span className="hl">{p.lesson}</span></p>
        {p.proof.length > 0 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 2, marginTop: 'auto' }}>
            {p.proof.map((l) => {
              const internal = l.href.startsWith('#');
              return <ArrowLink key={l.label} href={l.href} external={!internal} diagonal={!internal} gap={14} style={{ fontSize: 12, alignSelf: 'flex-start' }}>{l.label}</ArrowLink>;
            })}
          </div>
        )}
      </div>
    </div>
  </div>
);

/* One row per stop: the number and where to check it */
const ProofTable = () => (
  <div style={{ overflowX: 'auto', border: `2px solid ${C.ink}`, borderRadius: 12, background: C.card }}>
    <table style={{ width: '100%', minWidth: 560, borderCollapse: 'collapse', color: C.ink }}>
      <thead>
        <tr style={{ background: C.ink, color: C.paper }}>
          {X.proofCols.map((h) => (
            <th key={h} scope="col" style={{ textAlign: 'left', padding: '12px 18px', fontFamily: F.label, fontSize: 11, fontWeight: 700, letterSpacing: '0.16em', textTransform: 'uppercase' }}>{h}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {X.prints.map((p, i) => {
          const doc = p.proof.find((l) => !l.href.startsWith('#'));
          return (
            <tr key={p.id} style={{ borderTop: i ? `1px dashed ${C.sageDim}` : 'none' }}>
              <th scope="row" style={{ textAlign: 'left', padding: '14px 18px', fontFamily: F.display, fontWeight: 400, fontSize: 20, whiteSpace: 'nowrap' }}>{p.company}</th>
              <td style={{ padding: '14px 18px', fontFamily: F.body, fontSize: 18, lineHeight: 1.4 }}>{p.outcome}</td>
              <td style={{ padding: '6px 18px', fontFamily: F.label, fontSize: 12 }}>
                {doc
                  ? <ArrowLink href={doc.href} external diagonal gap={10} style={{ fontSize: 11 }}>{doc.label}</ArrowLink>
                  : <span style={{ color: C.muted, letterSpacing: '0.06em' }}>ON MY RESUME</span>}
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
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
    <section id="experience" ref={ref} style={{ maxWidth: 1240, margin: '0 auto', padding: '96px 24px 96px', color: C.ink }}>
      <Reveal>
        <SectionLabel n="02">{X.label}</SectionLabel>
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'flex-end', gap: '12px 32px' }}>
          <BigTitle>{X.title}</BigTitle>
          <p style={{ margin: '0 0 12px', fontFamily: F.label, fontSize: 12, fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', color: C.muted }}>{X.hint}</p>
        </div>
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

      <div style={{ display: 'flex', alignItems: 'center', gap: 16, margin: '72px 0 28px' }}>
        <div style={{ flex: 1, height: 1, background: C.sageDim }} />
        <span style={{ fontFamily: F.label, fontSize: 12, fontWeight: 600, letterSpacing: '0.18em', textTransform: 'uppercase' }}>{X.proofLabel}</span>
        <div style={{ flex: 1, height: 1, background: C.sageDim }} />
      </div>
      <Reveal><ProofTable /></Reveal>
      <div style={{ marginTop: 52 }}>
        <LetterCards letters={X.letters} />
      </div>
    </section>
  );
};
