import React, { useEffect, useState } from 'react';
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
          <span style={{ fontFamily: F.display, fontSize: 22 }}>{S.name}</span>
        </a>
        <nav aria-label="Shop shelves" className="nav-links" style={{
          display: 'flex', alignItems: 'center', gap: 22, marginLeft: 'auto',
          fontFamily: F.label, fontSize: 12, fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', color: C.ink,
        }}>
          {NAV.map(([id, label]) => (
            <a key={id} href={`#${id}`} className="nav-text" style={{ textDecoration: 'none', padding: '12px 0' }}>{label}</a>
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

/* The counter under the note: who I am in one glance. Member card + three skill tags. */
const Counter = () => (
  <Reveal style={{ marginTop: 'clamp(40px, 6vw, 56px)', width: '100%', maxWidth: 900 }}>
    <div className="counter" style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 300px) minmax(0, 1fr)', gap: 20, alignItems: 'stretch', color: C.ink }}>
      <div style={{ background: C.ink, color: C.paper, borderRadius: R.lg, padding: '18px 20px', display: 'flex', flexDirection: 'column', gap: 8, boxShadow: `6px 6px 0 ${C.sky}` }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontFamily: F.label, fontSize: 11, fontWeight: 600, letterSpacing: '0.22em', color: C.sky }}>MEMBER CARD</span>
          <span style={{ width: 30, height: 22, borderRadius: 5, background: C.gold }} />
        </div>
        <span style={{ fontFamily: F.display, fontSize: 24, lineHeight: 1.1 }}>{S.member.school}</span>
        <span style={{ fontFamily: F.body, fontSize: 16, color: C.glass }}>{S.member.degree}</span>
        <div style={{ marginTop: 'auto', display: 'flex', justifyContent: 'space-between', borderTop: `1px dashed ${C.inkSoft}`, paddingTop: 10, fontFamily: F.label, fontSize: 13, fontWeight: 500 }}>
          <span>{S.member.date}</span>
          <span style={{ color: C.gold, fontWeight: 700 }}>{S.member.gpa}</span>
        </div>
      </div>
      <ul aria-label="Skills" style={{ margin: 0, padding: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 12 }}>
        {S.skills.map((t, i) => (
          <li key={t.title} style={{
            flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 4, padding: '10px 16px 10px 32px',
            background: C.sand, border: `2px solid ${C.ink}`, borderRadius: `${R.xs}px ${R.lg}px ${R.lg}px ${R.xs}px`,
            position: 'relative', transform: `rotate(${[-0.8, 0.6, -0.5][i % 3]}deg)`,
          }}>
            <span aria-hidden="true" style={{ position: 'absolute', left: 10, top: '50%', marginTop: -6, width: 12, height: 12, borderRadius: '50%', background: C.paper, border: `2px solid ${C.ink}` }} />
            <span style={{ fontFamily: F.label, fontSize: 11, letterSpacing: '0.14em', fontWeight: 700, textTransform: 'uppercase' }}>{t.title}</span>
            <span style={{ fontFamily: F.body, fontSize: 16, lineHeight: 1.4, color: C.ink }}>{t.items.join(' · ')}</span>
          </li>
        ))}
      </ul>
    </div>
  </Reveal>
);

export const Shopfront = () => {
  const scallops = [C.red, C.card, C.sky, C.card];
  return (
    <header id="top">
      <div className="awning" style={{ height: 64, borderBottom: `3px solid ${C.ink}` }} />
      <div style={{ display: 'flex', justifyContent: 'center', marginTop: -2, overflow: 'hidden' }}>
        {[...Array(18)].map((_, i) => (
          <div key={i} style={{
            width: 88, height: 28, flexShrink: 0, borderRadius: '0 0 44px 44px',
            background: scallops[i % 4], border: `3px solid ${C.ink}`, borderTop: 'none',
          }} />
        ))}
      </div>

      <div style={{ maxWidth: 1040, margin: '0 auto', padding: '24px 24px 64px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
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

        {/* shop window */}
        <div style={{ position: 'relative', width: '100%', perspective: 1800 }}>
          <div style={{
            border: `4px solid ${C.ink}`, borderRadius: arch('160px'), background: C.glass,
            padding: 'clamp(64px, 9vw, 80px) clamp(16px, 4vw, 28px) clamp(48px, 7vw, 64px)', display: 'flex', flexDirection: 'column', alignItems: 'center',
            textAlign: 'center', boxShadow: `10px 10px 0 ${C.ink}`, position: 'relative', overflow: 'hidden',
          }}>
            <div style={{ position: 'absolute', left: '50%', top: 0, bottom: 0, width: 3, marginLeft: -1.5, background: 'rgba(15,32,56,0.08)' }} />

            {/* polaroid taped to the glass */}
            <div className="after-doors polaroid" style={{
              position: 'absolute', right: '5%', top: 96, transform: 'rotate(6deg)',
              background: C.card, padding: '8px 8px 22px', border: `1.5px solid ${C.ink}`, borderRadius: R.sm,
              boxShadow: '0 6px 14px rgba(15,32,56,0.18)',
            }}>
              <div style={{ position: 'absolute', top: -10, left: '50%', marginLeft: -22, width: 44, height: 16, background: 'rgba(237,190,92,0.7)' }} />
              <Photo src={S.photo} alt="Tam Mai" tint={C.sand} style={{ width: 92, height: 92, borderRadius: '46px 46px 6px 6px' }} />
            </div>

            <div className="after-doors" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 'clamp(14px, 2.4vw, 22px)', maxWidth: 860, color: C.ink, position: 'relative' }}>
              <span style={{ fontFamily: F.label, fontSize: 12, fontWeight: 600, letterSpacing: '0.24em', textTransform: 'uppercase', color: C.matcha }}>{S.label}</span>
              <h1 style={{ margin: 0, fontFamily: F.display, fontWeight: 400, fontSize: 'clamp(46px, 9vw, 120px)', lineHeight: 0.95, letterSpacing: '-0.02em', textWrap: 'balance' }}>{S.title.split(' by ')[0]}<br />by {S.title.split(' by ')[1]}</h1>
              <p style={{ margin: 0, fontFamily: F.body, fontSize: 'clamp(21px, 2.6vw, 30px)', lineHeight: 1.35, maxWidth: 680, textWrap: 'balance' }}>{S.hello} {S.headline}</p>
              <p className="hero-roles" style={{ margin: '4px 0 0', display: 'flex', flexWrap: 'wrap', justifyContent: 'center', alignItems: 'center', columnGap: 10, rowGap: 2, fontFamily: F.label, fontSize: 'clamp(12px, 1.4vw, 14px)', fontWeight: 600, letterSpacing: '0.04em', color: C.muted, lineHeight: 1.8 }}>
                {S.roles.map((r, i) => <React.Fragment key={r}>{i > 0 && <span className="role-dot" aria-hidden="true" style={{ color: C.red }}>·</span>}<span style={{ whiteSpace: 'nowrap' }}>{r}</span>{i < S.roles.length - 1 && <span className="sr-only">, </span>}</React.Fragment>)}
              </p>
            </div>
          </div>
          <Door side="left" />
          <Door side="right" />
        </div>

        <a href="#note" className="scroll-cue" style={{
          marginTop: 30, display: 'inline-flex', flexDirection: 'column', alignItems: 'center', gap: 6, minHeight: 44, padding: '4px 12px',
          color: C.inkSoft, textDecoration: 'none', fontFamily: F.label, fontSize: 12, fontWeight: 600, letterSpacing: '0.12em', textTransform: 'uppercase',
        }}>
          {S.scrollCue}
          <svg width="18" height="22" viewBox="0 0 18 22" aria-hidden="true"><path d="M9 2v17M3 13l6 6 6-6" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </a>

        <div style={{ marginTop: 'clamp(48px, 8vw, 80px)', width: '100%' }}>
          <KeepsakesNote />
        </div>

        <Counter />

        <div style={{ marginTop: 56, color: C.ink }}>
          <ArrowLink href="#featured" gap={48}>{S.cta}</ArrowLink>
        </div>
      </div>
    </header>
  );
};
