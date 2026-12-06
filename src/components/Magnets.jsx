import React, { useCallback, useEffect, useRef, useState } from 'react';
import { C, F, R, arch } from '../theme';
import { PROJECTS as P } from '../data';
import { note, useLinger } from '../track';
import { SectionLabel, BigTitle, Reveal, ArrowLink, Photo, QuiescentCover, Scallop } from './ui';

const STYLE = [
  { magnet: C.red, shape: '50%', tilt: '-1.5deg' },
  { magnet: '#2B4C8C', shape: '10px', tilt: '1.8deg' },
  { magnet: C.sky, shape: '50% 50% 8px 8px', tilt: '-1deg' },
  { magnet: C.gold, shape: '8px 50% 50% 8px', tilt: '1.2deg' },
];

/* Type-only cover art, so these two projects need no image files */
const ObservatoryPoster = () => (
  <div style={{ height: 160, borderRadius: arch('130px', R.sm), background: C.ink, color: C.paper, padding: '16px 18px', position: 'relative', overflow: 'hidden', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end' }}>
    <svg width="100%" height="100%" style={{ position: 'absolute', inset: 0 }} aria-hidden="true">
      {[...Array(60)].map((_, i) => {
        const x = (i % 12) * 26 + 14, y = Math.floor(i / 12) * 22 + 14;
        const lit = [3, 8, 15, 22, 27, 33, 41, 46, 52].includes(i);
        return <circle key={i} cx={x} cy={y} r={lit ? 3.5 : 2} fill={lit ? C.gold : C.inkSoft} />;
      })}
    </svg>
    <span style={{ position: 'relative', fontFamily: F.label, fontSize: 10, fontWeight: 600, letterSpacing: '0.2em', color: C.sky, paddingLeft: 14 }}>BLS · O*NET · IPUMS</span>
    <span style={{ position: 'relative', fontFamily: F.display, fontSize: 30, lineHeight: 0.95 }}>AI Displacement<br /><em style={{ color: C.gold }}>Observatory</em></span>
  </div>
);

const FinPulsePoster = () => (
  <div style={{ height: 160, borderRadius: arch('130px', R.sm), background: C.gold, color: C.ink, padding: '16px 18px', position: 'relative', overflow: 'hidden', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
    <span style={{ fontFamily: F.label, fontSize: 10, fontWeight: 600, letterSpacing: '0.2em', alignSelf: 'center' }}>1.15M ROWS · 26 FEATURES</span>
    <svg viewBox="0 0 300 50" width="100%" height="50" aria-hidden="true" style={{ position: 'absolute', left: 0, top: 54 }}>
      <path d="M0 30 H90 L104 30 L114 8 L126 46 L136 18 L146 30 H200 L210 22 L220 30 H300" fill="none" stroke={C.red} strokeWidth="3" strokeLinejoin="round" />
    </svg>
    <span style={{ fontFamily: F.display, fontSize: 40, lineHeight: 0.9 }}>FinPulse<span style={{ color: C.red }}>.</span></span>
  </div>
);

const MindfulPoster = () => (
  <div style={{ height: 160, borderRadius: arch('130px', R.sm), background: C.matcha, color: C.paper, padding: '16px 18px', position: 'relative', overflow: 'hidden', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
    <span style={{ fontFamily: F.label, fontSize: 10, fontWeight: 600, letterSpacing: '0.2em', color: C.glass, alignSelf: 'center' }}>5 APPS · 2 STORES</span>
    <span aria-hidden="true" style={{ position: 'absolute', right: 34, top: 44, fontSize: 24, letterSpacing: 4, color: C.gold }}>★★★<span style={{ color: 'rgba(255,255,255,.3)' }}>★★</span></span>
    <span style={{ fontFamily: F.display, fontSize: 32, lineHeight: 0.95 }}>Mindful<br /><em style={{ color: C.gold }}>App Pulse</em></span>
  </div>
);

const ShopPoster = () => (
  <div style={{ height: 160, borderRadius: arch('130px', R.sm), background: C.glass, color: C.ink, position: 'relative', overflow: 'hidden', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'flex-end', paddingBottom: 18 }}>
    <div className="awning" style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 34, borderBottom: `2px solid ${C.ink}` }} />
    <span style={{ fontFamily: F.display, fontSize: 40, lineHeight: 1 }}><em style={{ color: C.red }}>'Mai'</em> Memoirs</span>
    <span style={{ marginTop: 6, fontFamily: F.label, fontSize: 11, fontWeight: 500, letterSpacing: '0.14em', color: C.muted }}>a souvenir shop by Tam Mai</span>
  </div>
);

/* Tab icons, Notion style */
const TabIcon = ({ id }) => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {id === 'product'
      ? <><rect x="3" y="4" width="18" height="14" rx="2" /><path d="M3 8h18M8 21h8M12 18v3" /></>
      : <><ellipse cx="12" cy="5" rx="8" ry="3" /><path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3" /></>}
  </svg>
);

const Poster = ({ p }) => (
  p.poster === 'quiescent' ? <QuiescentCover height={160} compact style={{ borderRadius: arch('130px', R.sm) }} />
    : p.poster === 'shop' ? <ShopPoster />
    : p.poster === 'observatory' ? <ObservatoryPoster />
    : p.poster === 'mindful' ? <MindfulPoster />
      : p.poster === 'finpulse' ? <FinPulsePoster />
        : <Photo src={p.image} alt="" tint={C.sand} style={{ height: 160, borderRadius: arch('130px', R.sm) }} />
);

/* The magnet face: name and one-line result. Tap to flip it over. */
const Magnet = ({ p, i, onOpen }) => {
  const st = STYLE[i % STYLE.length];
  return (
    <button type="button" className="magnet" onClick={onOpen} aria-haspopup="dialog" aria-label={`${p.name}: ${p.line} Open details`}
      style={{
        position: 'relative', width: '100%', height: '100%', rotate: st.tilt, textAlign: 'left', font: 'inherit', color: C.ink,
        background: C.card, border: `2px solid ${C.ink}`, borderRadius: R.lg, boxShadow: `6px 6px 0 ${C.ink}`, padding: '34px 18px 20px',
        display: 'flex', flexDirection: 'column', gap: 12,
      }}>
      <span aria-hidden="true" style={{
        position: 'absolute', top: -20, left: '50%', marginLeft: -22, width: 44, height: 44, zIndex: 1,
        borderRadius: st.shape, background: st.magnet, border: `3px solid ${C.ink}`, boxShadow: `0 4px 0 ${C.ink}`,
      }} />
      <Poster p={p} />
      <span style={{ fontFamily: F.display, fontSize: 27, lineHeight: 1.1 }}>{p.name}</span>
      <span style={{ fontFamily: F.body, fontSize: 18, lineHeight: 1.45, flex: 1 }}>{p.line}</span>
    </button>
  );
};

const Field = ({ title, children }) => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
    <span style={{ fontFamily: F.label, fontSize: 11, fontWeight: 700, letterSpacing: '0.16em', textTransform: 'uppercase', color: C.inkSoft }}>{title}</span>
    {children}
  </div>
);

/* The back of the magnet: problem, contribution, tools, results, links */
const Detail = ({ p, onClose }) => {
  const close = useRef(null);
  useEffect(() => {
    const prev = document.activeElement;
    close.current?.focus();
    const k = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', k);
    const o = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { window.removeEventListener('keydown', k); document.body.style.overflow = o; prev?.focus?.(); };
  }, [onClose]);
  return (
    <div onClick={onClose} style={{ position: 'fixed', inset: 0, zIndex: 80, background: 'rgba(5,11,20,0.55)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 16 }}>
      <div role="dialog" aria-modal="true" aria-labelledby="magnet-title" className="pop" onClick={(e) => e.stopPropagation()} style={{
        position: 'relative', width: '100%', maxWidth: 680, maxHeight: 'calc(100vh - 32px)', overflowY: 'auto',
        background: C.card, color: C.ink, border: `3px solid ${C.ink}`, borderRadius: arch('min(120px, 18vw)', R.lg), boxShadow: `10px 10px 0 ${C.ink}`,
        padding: 'clamp(40px, 6vw, 56px) clamp(22px, 4vw, 34px) clamp(22px, 4vw, 34px)', display: 'flex', flexDirection: 'column', gap: 22,
      }}>
        <button ref={close} type="button" onClick={onClose} aria-label="Close" style={{
          position: 'absolute', top: 14, right: 14, width: 44, height: 44, borderRadius: '50%', border: `2px solid ${C.ink}`,
          background: C.paper, cursor: 'pointer', fontSize: 20, lineHeight: 1, color: C.ink,
        }}>×</button>
        <div style={{ paddingRight: 52 }}>
          <span style={{ fontFamily: F.label, fontSize: 11, fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', color: C.muted }}>{p.dates}</span>
          <h3 id="magnet-title" style={{ margin: '6px 0 0', fontFamily: F.display, fontWeight: 400, fontSize: 'clamp(32px, 5vw, 44px)', lineHeight: 1 }}>{p.name}</h3>
        </div>
        <Field title={P.fields.problem}><p style={{ margin: 0, fontFamily: F.body, fontSize: 19, lineHeight: 1.5 }}>{p.problem}</p></Field>
        <Field title={P.fields.contribution}>
          <ul style={{ margin: 0, paddingLeft: 20, fontFamily: F.body, fontSize: 18, lineHeight: 1.5 }}>{p.contribution.map((x) => <li key={x}>{x}</li>)}</ul>
        </Field>
        {p.artifacts?.length > 0 && (
          <Field title={P.fields.artifacts}>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
              {p.artifacts.map((x) => <span key={x} style={{ fontFamily: F.body, fontSize: 16, padding: '6px 12px', borderRadius: R.sm, border: `1.5px dashed ${C.ink}`, background: C.glass }}>{x}</span>)}
            </div>
          </Field>
        )}
        <Field title={P.fields.tools}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            {p.tools.map((x) => <span key={x} style={{ fontFamily: F.label, fontSize: 12, fontWeight: 600, padding: '5px 11px', borderRadius: 999, border: `1.5px solid ${C.ink}`, background: C.paper }}>{x}</span>)}
          </div>
        </Field>
        <Field title={P.fields.results}>
          <ul style={{ margin: 0, padding: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 6 }}>
            {p.results.map((x) => <li key={x} style={{ fontFamily: F.body, fontSize: 19, lineHeight: 1.45 }}><span className="hl">{x}</span></li>)}
          </ul>
        </Field>
        <div style={{ display: 'flex', gap: '8px 26px', flexWrap: 'wrap' }}>
          {p.links.map((l) => (
            <ArrowLink key={l.label} href={l.href} external={!l.internal} diagonal={!l.internal} gap={18} style={{ fontSize: 12 }}>{l.label}</ArrowLink>
          ))}
        </div>
      </div>
    </div>
  );
};

export const Magnets = () => {
  const ref = useRef(null);
  const [tab, setTab] = useState(P.tabs[0].id);
  const [open, setOpen] = useState(null);
  useLinger(ref, 'linger-projects', 'Projects');
  const shown = P.projects.filter((p) => p.tab === tab);
  const current = P.projects.find((p) => p.id === open);
  const closeDetail = useCallback(() => setOpen(null), []);
  const pick = (p) => { setOpen(p.id); note(`proj-${p.id}`, `${p.name} magnet`); };
  const onKeyTabs = (e) => {
    const i = P.tabs.findIndex((t) => t.id === tab);
    const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
    if (!d) return;
    const next = P.tabs[(i + d + P.tabs.length) % P.tabs.length];
    setTab(next.id);
    document.getElementById(`tab-${next.id}`)?.focus();
  };

  return (
    <section id="projects" ref={ref} style={{ position: 'relative', background: C.gold, padding: '96px 24px', color: C.ink }}>
      <Scallop color={C.paper} />
      <div style={{ maxWidth: 1240, margin: '0 auto' }}>
        <Reveal>
          <SectionLabel n="03">{P.label}</SectionLabel>
          <BigTitle>{P.title}</BigTitle>
        </Reveal>

        {/* Notion-style view tabs */}
        <div role="tablist" aria-label="Project categories" onKeyDown={onKeyTabs}
          style={{ marginTop: 36, display: 'flex', alignItems: 'center', gap: 4, borderBottom: `1.5px solid rgba(15,32,56,0.25)` }}>
          {P.tabs.map((t) => {
            const on = t.id === tab;
            const count = P.projects.filter((p) => p.tab === t.id).length;
            return (
              <button key={t.id} id={`tab-${t.id}`} type="button" role="tab" aria-selected={on} aria-controls="magnet-panel" tabIndex={on ? 0 : -1}
                className="tab" onClick={() => setTab(t.id)} style={{
                  position: 'relative', display: 'inline-flex', alignItems: 'center', gap: 8, minHeight: 44, padding: '0 14px', marginBottom: -1.5,
                  border: 'none', borderBottom: `2.5px solid ${on ? C.ink : 'transparent'}`, borderRadius: `${R.sm}px ${R.sm}px 0 0`, cursor: 'pointer',
                  background: 'transparent', color: on ? C.ink : C.inkSoft, opacity: on ? 1 : 0.75,
                  fontFamily: F.label, fontSize: 14, fontWeight: on ? 700 : 500,
                }}>
                <TabIcon id={t.id} />{t.label}
                <span style={{ fontSize: 11, fontWeight: 600, padding: '1px 7px', borderRadius: 999, background: on ? C.ink : 'rgba(15,32,56,0.12)', color: on ? C.gold : C.ink }}>{count}</span>
              </button>
            );
          })}
        </div>

        <div id="magnet-panel" role="tabpanel" aria-labelledby={`tab-${tab}`} key={tab} className="pop"
          style={{ marginTop: 56, display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 290px), 1fr))', gap: '52px 36px' }}>
          {shown.map((p) => <Magnet key={p.id} p={p} i={P.projects.indexOf(p)} onOpen={() => pick(p)} />)}
        </div>
      </div>
      {current && <Detail p={current} onClose={closeDetail} />}
    </section>
  );
};
