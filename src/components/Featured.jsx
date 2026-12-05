import React, { useEffect, useRef, useState } from 'react';
import { C, F, R, arch } from '../theme';
import { FEATURED as FT } from '../data';
import { SectionLabel, BigTitle, Reveal, Photo, BrassLabel, Arrow, QuiescentCover, Scallop } from './ui';
import { useLinger } from '../track';

/* Rough read time from the post body, like a newsletter would show */
export const readTime = (s) => {
  const words = s.body.reduce((n, b) => n + [b.text, ...[...(b.items || b.steps || b.kids || []), b.top, b.mid].filter(Boolean).map((x) => (typeof x === 'string' ? x : [x.n, x.l, x.caption, x.title, x.note].filter(Boolean).join(' ')))].join(' ').split(/\s+/).filter(Boolean).length, 0);
  return Math.max(1, Math.round(words / 220));
};

export const Byline = ({ s, light = false, size = 36 }) => (
  <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
    <Photo src={FT.avatar} alt="" style={{ width: size, height: size, borderRadius: '50%', flexShrink: 0, border: `1.5px solid ${light ? C.paper : C.ink}` }} />
    <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.3 }}>
      <span style={{ fontFamily: F.label, fontSize: 13, fontWeight: 700, color: light ? C.paper : C.ink }}>{FT.author}</span>
      <span style={{ fontFamily: F.label, fontSize: 12, fontWeight: 500, color: light ? C.sageDim : C.muted }}>
        {s.period} · {readTime(s)} {FT.readSuffix}
      </span>
    </div>
  </div>
);

export const Kicker = ({ s }) => (
  <span style={{ fontFamily: F.label, fontSize: 11, fontWeight: 700, letterSpacing: '0.16em', textTransform: 'uppercase', color: C.red }}>
    {s.kicker}
  </span>
);

const ReadButton = ({ id, title }) => (
  <a href={`#/story/${id}`} className="read-btn" aria-label={`${FT.cta}: ${title}`} style={{
    alignSelf: 'flex-start', display: 'inline-flex', alignItems: 'center', gap: 12, minHeight: 46, padding: '0 20px', borderRadius: 999,
    background: C.gold, color: C.ink, border: `2px solid ${C.ink}`, boxShadow: `3px 3px 0 ${C.ink}`, textDecoration: 'none',
    fontFamily: F.label, fontSize: 12, fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', transition: 'background .2s, color .2s',
  }}>{FT.cta}<Arrow size={15} /></a>
);

const Cover = ({ s, height }) => (s.cover === 'quiescent'
  ? <QuiescentCover height={height} />
  : <Photo src={s.cover} alt="" style={{ height }} />);

/* The star: one arched frame, the brightest light */
const Spotlight = ({ s }) => (
  <div id={`story-${s.id}`} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', scrollMarginTop: 90 }}>
    <article style={{
      position: 'relative', width: '100%', maxWidth: 1000, background: C.card, color: C.ink,
      border: `5px solid ${C.brass}`, outline: `3px solid ${C.ink}`,
      borderRadius: arch('min(240px, 40vw)', R.lg), overflow: 'hidden',
      boxShadow: '0 0 0 10px rgba(237,190,92,0.08), 0 0 90px rgba(255,232,170,0.35)',
    }}>
      <div style={{ position: 'relative' }}>
        <Cover s={s} height="clamp(220px, 28vw, 320px)" />
        {s.status && (
          <span style={{
            position: 'absolute', left: '50%', bottom: 16, transform: 'translateX(-50%)', display: 'inline-flex', alignItems: 'center', gap: 8,
            padding: '6px 14px', borderRadius: 999, background: C.gold, border: `2px solid ${C.ink}`, whiteSpace: 'nowrap',
            fontFamily: F.label, fontSize: 11, fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase',
          }}><span style={{ width: 8, height: 8, borderRadius: '50%', background: C.red }} />{s.status}</span>
        )}
      </div>
      <div style={{ padding: 'clamp(24px, 4.5vw, 48px)', maxWidth: 780, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 16 }}>
        <Kicker s={s} />
        <h3 style={{ margin: 0, fontFamily: F.display, fontWeight: 400, fontSize: 'clamp(36px, 5vw, 60px)', lineHeight: 1, letterSpacing: '-0.015em' }}>{s.title}</h3>
        <p style={{ margin: 0, fontFamily: F.body, fontSize: 'clamp(19px, 2vw, 23px)', lineHeight: 1.4, color: C.inkSoft }}>{s.dek}</p>
        <div style={{ borderTop: `1px solid ${C.sageDim}`, borderBottom: `1px solid ${C.sageDim}`, padding: '12px 0' }}><Byline s={s} /></div>
        <p style={{ margin: 0, fontFamily: F.body, fontSize: 19, lineHeight: 1.65 }}>{s.excerpt}</p>
        <div style={{ paddingTop: 6 }}><ReadButton id={s.id} title={s.title} /></div>
      </div>
    </article>
    <BrassLabel items={s.skills} style={{ marginTop: -2, maxWidth: 'min(820px, 92%)' }} />
  </div>
);

/* The supporting posts: smaller frames, lit up on hover */
const SideFrame = ({ s }) => (
  <div id={`story-${s.id}`} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', height: '100%', scrollMarginTop: 90 }}>
    <article className="frame-dim" style={{
      width: '100%', flex: 1, background: C.card, color: C.ink, border: `4px solid ${C.brass}`, outline: `2px solid ${C.ink}`,
      borderRadius: arch('min(200px, 40vw)', R.lg), overflow: 'hidden', display: 'flex', flexDirection: 'column',
    }}>
      <Cover s={s} height={220} />
      <div style={{ padding: '22px 24px 24px', display: 'flex', flexDirection: 'column', gap: 12, flex: 1 }}>
        <Kicker s={s} />
        <h3 style={{ margin: 0, fontFamily: F.display, fontWeight: 400, fontSize: 32, lineHeight: 1.05 }}>{s.title}</h3>
        <p style={{ margin: 0, fontFamily: F.body, fontSize: 18, lineHeight: 1.45, color: C.inkSoft }}>{s.dek}</p>
        <div style={{ borderTop: `1px solid ${C.sageDim}`, paddingTop: 12 }}><Byline s={s} size={32} /></div>
        <p style={{ margin: 0, fontFamily: F.body, fontSize: 17, lineHeight: 1.6 }}>{s.excerpt}</p>
        <div style={{ marginTop: 'auto', paddingTop: 8 }}><ReadButton id={s.id} title={s.title} /></div>
      </div>
    </article>
    <BrassLabel items={s.skills} style={{ marginTop: -2, maxWidth: '94%', fontSize: 10, padding: '8px 26px' }} />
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

      <Scallop color={C.paper} />
      <div style={{ position: 'relative', maxWidth: 1240, margin: '0 auto' }}>
        <Reveal>
          <SectionLabel n="01" light>{FT.label}</SectionLabel>
          <BigTitle>{FT.title}</BigTitle>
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
