import React, { useEffect, useRef, useState } from 'react';
import { C, F } from '../theme';
import { SAYHI as H, LINKS } from '../data';
import { SectionLabel, Reveal, ArrowLink } from './ui';
import { useReceipt } from '../track';

const KIND = { opened: 'OPENED', lingered: '5s+' };

/* Builds the receipt from what this visitor opened or lingered on */
const buildLines = (items, stamp) => {
  const rule = { t: 'rule' };
  const lines = [
    { t: 'center', text: H.shop, bold: true },
    { t: 'center', text: H.shopSub },
    rule,
    { t: 'text', text: stamp },
    rule,
    { t: 'text', text: H.picked, bold: true },
  ];
  if (!items.length) lines.push({ t: 'text', text: H.empty, dim: true });
  items.forEach((x) => lines.push({ t: 'row', left: x.label, right: KIND[x.kind] || 'OPENED', key: x.id }));
  lines.push(rule,
    { t: 'row', left: H.items, right: String(items.length), bold: true },
    { t: 'row', left: H.total, right: H.totalValue, bold: true },
    { t: 'text', text: H.totalNote, dim: true, right: true },
    rule,
    { t: 'text', text: H.contact, bold: true },
    { t: 'link', text: `✉  ${LINKS.emailText}`, href: LINKS.email },
    { t: 'link', text: 'in  linkedin.com/in/tammaingoc', href: LINKS.linkedin, ext: true },
    { t: 'link', text: 'gh  github.com/tammai1610', href: LINKS.github, ext: true },
    rule,
    { t: 'center', text: H.thanks },
    { t: 'barcode' },
  );
  return lines.map((l, i) => ({ ...l, key: l.key || `${l.t}-${l.text || l.left || ''}-${i}` }));
};

const Line = ({ l }) => {
  const base = { display: 'block', minHeight: 22 };
  if (l.t === 'rule') return <span className="r-line" aria-hidden="true" style={{ ...base, minHeight: 0, margin: '8px 0', borderTop: `1.5px dashed ${C.ink}`, opacity: 0.5 }} />;
  if (l.t === 'barcode') {
    return (
      <span className="r-line" aria-hidden="true" style={{ ...base, height: 38, marginTop: 10, background: `repeating-linear-gradient(90deg, ${C.ink} 0 2px, transparent 2px 4px, ${C.ink} 4px 7px, transparent 7px 9px, ${C.ink} 9px 10px, transparent 10px 13px)` }} />
    );
  }
  if (l.t === 'row') {
    return (
      <span className="r-line" style={{ ...base, display: 'flex', alignItems: 'baseline', gap: 6, fontWeight: l.bold ? 700 : 400 }}>
        <span style={{ minWidth: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{l.left}</span>
        <span aria-hidden="true" style={{ flex: 1, minWidth: 12, borderBottom: `2px dotted ${C.ink}`, opacity: 0.45, transform: 'translateY(-4px)' }} />
        <span style={{ flexShrink: 0 }}>{l.right}</span>
      </span>
    );
  }
  if (l.t === 'link') {
    return (
      <a className="r-line r-link" href={l.href} {...(l.ext ? { target: '_blank', rel: 'noreferrer' } : {})}
        style={{ ...base, minHeight: 32, paddingTop: 5, color: C.ink, textDecoration: 'underline', textUnderlineOffset: 3, overflowWrap: 'anywhere' }}>
        {l.text}
      </a>
    );
  }
  return (
    <span className="r-line" style={{ ...base, textAlign: l.t === 'center' ? 'center' : l.right ? 'right' : 'left', fontWeight: l.bold ? 700 : 400, opacity: l.dim ? 0.6 : 1 }}>{l.text}</span>
  );
};

/* The register: lines print one by one once the counter comes into view */
const Register = () => {
  const items = useReceipt();
  const ref = useRef(null);
  const [on, setOn] = useState(false);
  const [printed, setPrinted] = useState(0);
  const [stamp] = useState(() => {
    const d = new Date();
    return `${d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}  ${d.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })}`;
  });
  const lines = buildLines(items, stamp);

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setOn(true); }, { threshold: 0.25 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  useEffect(() => {
    if (!on || printed >= lines.length) return undefined;
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduce) { setPrinted(lines.length); return undefined; }
    const t = setTimeout(() => setPrinted((p) => p + 1), 120);
    return () => clearTimeout(t);
  }, [on, printed, lines.length]);

  const done = printed >= lines.length;

  return (
    <div ref={ref} style={{ width: '100%', maxWidth: 410, margin: '0 auto', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      {/* register body */}
      <div aria-hidden="true" style={{ width: '100%', position: 'relative' }}>
        <div style={{ margin: '0 auto', width: '62%', height: 54, background: C.ink, borderRadius: '10px 10px 0 0', border: `3px solid ${C.ink}`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <span style={{ fontFamily: F.mono, fontSize: 18, color: C.sage, letterSpacing: '0.1em', background: '#0B1A2C', padding: '4px 12px', borderRadius: 4 }}>
            {String(items.length).padStart(2, '0')} ITEMS
          </span>
        </div>
        <div style={{ background: C.matcha, border: `3px solid ${C.ink}`, borderRadius: 14, padding: '16px 18px 14px', boxShadow: `8px 8px 0 ${C.ink}` }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 7 }}>
            {[...Array(8)].map((_, k) => (
              <span key={k} style={{ height: 18, borderRadius: 4, background: k === 7 ? C.gold : C.card, border: `2px solid ${C.ink}` }} />
            ))}
          </div>
          <div style={{ marginTop: 14, height: 10, borderRadius: 5, background: C.film, boxShadow: 'inset 0 2px 0 rgba(0,0,0,.5)' }} />
        </div>
      </div>

      {/* the receipt, feeding out of the slot */}
      <div role="region" aria-label="Your receipt" style={{
        width: '86%', marginTop: -16, padding: '22px 18px 18px', background: '#FFFDF7', color: C.ink, fontFamily: F.mono, fontSize: 'clamp(11px, 3.3vw, 14px)', lineHeight: 1.5,
        boxShadow: '0 12px 24px rgba(15,32,56,0.18)', position: 'relative',
        clipPath: 'polygon(0 0, 100% 0, 100% calc(100% - 8px), 95% 100%, 90% calc(100% - 8px), 85% 100%, 80% calc(100% - 8px), 75% 100%, 70% calc(100% - 8px), 65% 100%, 60% calc(100% - 8px), 55% 100%, 50% calc(100% - 8px), 45% 100%, 40% calc(100% - 8px), 35% 100%, 30% calc(100% - 8px), 25% 100%, 20% calc(100% - 8px), 15% 100%, 10% calc(100% - 8px), 5% 100%, 0 calc(100% - 8px))',
        minHeight: 60,
      }}>
        {lines.slice(0, printed).map((l) => <Line key={l.key} l={l} />)}
        {!done && on && <span aria-hidden="true" style={{ display: 'block', height: 22, opacity: 0.4 }}>▌</span>}
        <div style={{ height: 14 }} />
      </div>

      <a href={LINKS.resume} download="Tam-Mai-Resume.pdf" className="read-btn" style={{
        marginTop: 26, display: 'inline-flex', alignItems: 'center', gap: 10, minHeight: 48, padding: '0 22px', borderRadius: 999,
        background: C.gold, color: C.ink, border: `2px solid ${C.ink}`, boxShadow: `3px 3px 0 ${C.ink}`, textDecoration: 'none',
        fontFamily: F.label, fontSize: 13, fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', transition: 'background .2s, color .2s',
      }}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true"><path d="M12 4v12M6 11l6 6 6-6M5 20h14" /></svg>
        {H.take}
      </a>
      <span style={{ marginTop: 8, fontFamily: F.label, fontSize: 11, fontWeight: 600, letterSpacing: '0.08em', color: C.muted, textTransform: 'uppercase' }}>{H.takeNote}</span>
    </div>
  );
};

export const SayHi = () => (
  <section id="hi" style={{ background: C.glass, padding: '96px 24px 104px', color: C.ink }}>
    <div style={{ maxWidth: 1240, margin: '0 auto' }}>
      <SectionLabel n="05">{H.label}</SectionLabel>
      <div style={{ marginTop: 28, display: 'flex', flexWrap: 'wrap', alignItems: 'flex-start', gap: 56 }}>
        <Reveal style={{ flex: '999 1 480px', minWidth: 0, display: 'flex', flexDirection: 'column', gap: 28, paddingTop: 20 }}>
          <h2 style={{ margin: 0, fontFamily: F.display, fontWeight: 400, fontSize: 'clamp(48px, 6.5vw, 92px)', lineHeight: 0.98, letterSpacing: '-0.02em' }}>
            {H.title[0]}<br />{H.title[1]}
          </h2>
          <p style={{ margin: 0, maxWidth: 520, fontFamily: F.body, fontSize: 21, lineHeight: 1.6 }}>{H.body}</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px 32px', alignItems: 'center' }}>
            <ArrowLink href={LINKS.email} gap={24}>Email me</ArrowLink>
            <ArrowLink href={LINKS.linkedin} external diagonal gap={12}>LinkedIn</ArrowLink>
            <ArrowLink href={LINKS.github} external diagonal gap={12}>GitHub</ArrowLink>
          </div>
          <p style={{ margin: 0, maxWidth: 440, fontFamily: F.body, fontStyle: 'italic', fontSize: 16, lineHeight: 1.5, color: C.muted }}>{H.privacy}</p>
        </Reveal>
        <div style={{ flex: '1 1 340px', minWidth: 0 }}>
          <Register />
        </div>
      </div>
    </div>
  </section>
);
