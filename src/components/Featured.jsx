import React, { useEffect, useRef, useState } from 'react';
import { C, F } from '../theme';
import { FEATURED as FT } from '../data';
import { SectionLabel, BigTitle, Reveal, Photo, BrassLabel, ShowsTag, Arrow } from './ui';
import { useLinger } from '../track';

const Rows = ({ s, size = 18 }) => (
  <dl style={{ margin: 0, display: 'flex', flexDirection: 'column', gap: 12 }}>
    {['role', 'problem', 'result'].map((k) => (
      <div key={k} style={{ display: 'grid', gridTemplateColumns: '78px minmax(0, 1fr)', gap: 12, alignItems: 'baseline', borderTop: `1px dashed ${C.sageDim}`, paddingTop: 10 }}>
        <dt style={{ fontFamily: F.label, fontSize: 10, fontWeight: 700, letterSpacing: '0.16em', textTransform: 'uppercase', color: k === 'result' ? C.red : C.matcha }}>{FT.rows[k]}</dt>
        <dd style={{ margin: 0, fontFamily: F.body, fontSize: size, lineHeight: 1.45 }}>
          {k === 'result' ? <span className="hl">{s[k]}</span> : s[k]}
        </dd>
      </div>
    ))}
  </dl>
);

const ReadButton = ({ id, name }) => (
  <a href={`#/story/${id}`} className="read-btn" aria-label={`${FT.cta}: ${name}`} style={{
    alignSelf: 'flex-start', display: 'inline-flex', alignItems: 'center', gap: 12, minHeight: 46, padding: '0 20px', borderRadius: 999,
    background: C.gold, color: C.ink, border: `2px solid ${C.ink}`, boxShadow: `3px 3px 0 ${C.ink}`, textDecoration: 'none',
    fontFamily: F.label, fontSize: 12, fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', transition: 'background .2s, color .2s',
  }}>{FT.cta}<Arrow size={15} /></a>
);

/* The star: one arched frame, the brightest light */
const Spotlight = ({ s }) => (
  <div id={`story-${s.id}`} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', scrollMarginTop: 90 }}>
    <article style={{
      position: 'relative', width: '100%', maxWidth: 1000, background: C.card, color: C.ink,
      border: `5px solid ${C.brass}`, outline: `3px solid ${C.ink}`, outlineOffset: 0,
      borderRadius: 'min(240px, 40vw) min(240px, 40vw) 14px 14px', overflow: 'hidden',
      boxShadow: '0 0 0 10px rgba(237,190,92,0.08), 0 0 90px rgba(255,232,170,0.35)',
    }}>
      <div style={{ position: 'relative' }}>
        <Photo src={s.photo} alt={`${s.name} library screen`} style={{ height: 'clamp(190px, 24vw, 290px)' }} />
        <span style={{
          position: 'absolute', left: '50%', bottom: 16, transform: 'translateX(-50%)', display: 'inline-flex', alignItems: 'center', gap: 8,
          padding: '6px 14px', borderRadius: 999, background: C.gold, border: `2px solid ${C.ink}`, whiteSpace: 'nowrap',
          fontFamily: F.label, fontSize: 11, fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase',
        }}><span style={{ width: 8, height: 8, borderRadius: '50%', background: C.red }} />{s.status}</span>
      </div>
      <div style={{ padding: 'clamp(22px, 4vw, 40px)', display: 'flex', flexWrap: 'wrap', gap: '24px 44px' }}>
        <div style={{ flex: '1 1 260px', display: 'flex', flexDirection: 'column', gap: 10 }}>
          <h3 style={{ margin: 0, fontFamily: F.display, fontWeight: 400, fontSize: 'clamp(48px, 6vw, 72px)', lineHeight: 0.95, letterSpacing: '-0.02em' }}>{s.name}.</h3>
          <p style={{ margin: 0, fontFamily: F.body, fontStyle: 'italic', fontSize: 22, lineHeight: 1.35, color: C.inkSoft }}>{s.tagline}</p>
          <div style={{ marginTop: 'auto', paddingTop: 14 }}><ReadButton id={s.id} name={s.name} /></div>
        </div>
        <div style={{ flex: '1.4 1 340px' }}><Rows s={s} size={19} /></div>
      </div>
    </article>
    <BrassLabel items={s.skills} style={{ marginTop: -2, maxWidth: 'min(820px, 92%)' }} />
    <ShowsTag label={FT.showsLabel} value={s.shows} line={s.showsLine} />
  </div>
);

/* The supporting acts: smaller frames, lit up on hover */
const SideFrame = ({ s }) => (
  <div id={`story-${s.id}`} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', height: '100%', scrollMarginTop: 90 }}>
    <article className="frame-dim" style={{
      width: '100%', flex: 1, background: C.card, color: C.ink, border: `4px solid ${C.brass}`, outline: `2px solid ${C.ink}`,
      borderRadius: 10, overflow: 'hidden', display: 'flex', flexDirection: 'column',
    }}>
      <Photo src={s.photo} alt={`${s.name}, ${s.role}`} style={{ height: 210 }} />
      <div style={{ padding: '22px 24px 24px', display: 'flex', flexDirection: 'column', gap: 16, flex: 1 }}>
        <h3 style={{ margin: 0, fontFamily: F.display, fontWeight: 400, fontSize: 36, lineHeight: 1 }}>{s.name}.</h3>
        <Rows s={s} />
        <div style={{ marginTop: 'auto', paddingTop: 6 }}><ReadButton id={s.id} name={s.name} /></div>
      </div>
    </article>
    <BrassLabel items={s.skills} style={{ marginTop: -2, maxWidth: '94%', fontSize: 10, padding: '8px 26px' }} />
    <ShowsTag label={FT.showsLabel} value={s.shows} line={s.showsLine} />
  </div>
);

export const Featured = () => {
  const ref = useRef(null);
  const [lit, setLit] = useState(false);
  useLinger(ref, 'linger-featured', 'Featured stories');
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setLit(true); }, { threshold: 0.12 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  const [star, ...rest] = FT.stories;

  return (
    <section id="featured" ref={ref} className="stage" style={{
      position: 'relative', overflow: 'hidden', padding: '96px 24px 104px', color: C.paper,
      backgroundColor: lit ? C.film : C.inkSoft,
    }}>
      {/* the lamp and its cone of light */}
      <div aria-hidden="true" className="spot" style={{
        position: 'absolute', inset: 0, pointerEvents: 'none', opacity: lit ? 1 : 0,
        background: 'radial-gradient(ellipse 46% 52% at 50% 26%, rgba(255,232,170,0.24), rgba(255,232,170,0.07) 55%, transparent 75%)',
      }} />
      <div aria-hidden="true" className="spot" style={{
        position: 'absolute', left: '50%', top: 0, width: 'min(1100px, 140vw)', height: 900, transform: 'translateX(-50%)', pointerEvents: 'none',
        opacity: lit ? 1 : 0, clipPath: 'polygon(46% 0, 54% 0, 100% 100%, 0 100%)',
        background: 'linear-gradient(180deg, rgba(255,236,190,0.16), rgba(255,236,190,0.02) 80%, transparent)',
      }} />

      <div style={{ position: 'relative', maxWidth: 1240, margin: '0 auto' }}>
        <Reveal>
          <SectionLabel n="01" light>{FT.label}</SectionLabel>
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'flex-end', gap: '12px 32px' }}>
            <BigTitle>{FT.title}</BigTitle>
            <p style={{ margin: '0 0 12px', maxWidth: 380, fontFamily: F.body, fontStyle: 'italic', fontSize: 21, lineHeight: 1.45, color: C.sageDim }}>{FT.intro}</p>
          </div>
        </Reveal>

        <Reveal style={{ marginTop: 56 }}>
          <Spotlight s={star} />
        </Reveal>

        <div style={{ marginTop: 72, display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 380px), 1fr))', gap: '56px 40px', maxWidth: 1080, marginLeft: 'auto', marginRight: 'auto' }}>
          {rest.map((s, i) => (
            <Reveal key={s.id} delay={i * 120} style={{ height: '100%' }}>
              <SideFrame s={s} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};
