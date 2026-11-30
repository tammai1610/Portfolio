import React, { useEffect, useState } from 'react';
import { C, F } from '../theme';
import { STORIES, FEATURED } from '../data';
import { Reveal, ArrowLink, Arrow, Photo, BrassLabel, ShowsTag, BackLink } from './ui';
import { note } from '../track';

/* The live prototype, framed like a browser window. Click "Try it here" to use it in place. */
const LivePreview = ({ s }) => {
  const [live, setLive] = useState(false);
  return (
    <div style={{ background: C.card, border: `3px solid ${C.ink}`, borderRadius: 14, boxShadow: `10px 10px 0 ${C.ink}`, overflow: 'hidden' }}>
      <div style={{ height: 38, background: C.glass, borderBottom: `2px solid ${C.ink}`, display: 'flex', alignItems: 'center', gap: 6, padding: '0 12px' }}>
        {[C.red, C.gold, C.sage].map((c) => <span key={c} style={{ width: 11, height: 11, borderRadius: '50%', background: c, border: `1.5px solid ${C.ink}` }} />)}
        <span style={{
          flex: 1, minWidth: 0, margin: '0 10px', height: 24, borderRadius: 12, background: C.card, border: `1px solid ${C.sageDim}`,
          display: 'flex', alignItems: 'center', padding: '0 12px', fontFamily: F.label, fontSize: 12, color: C.muted,
          whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis',
        }}>{s.embedLabel}</span>
        <a href={s.embed} target="_blank" rel="noreferrer" aria-label="Open the prototype in a new tab" style={{ color: C.ink, display: 'inline-flex', padding: 6 }}>
          <Arrow size={16} diagonal />
        </a>
      </div>
      <div style={{ position: 'relative', aspectRatio: '16 / 10', maxWidth: '100%', background: C.sageDim }}>
        {live ? (
          <iframe src={s.embed} title={`${s.name} live prototype`} loading="lazy"
            style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', border: 0, background: C.card }} />
        ) : (
          <>
            <Photo src={s.image} alt={`${s.name} screen`} tint={C.sageDim} style={{ position: 'absolute', inset: 0 }} />
            <button type="button" onClick={() => { setLive(true); note('live-quiescent', 'Tried the Quiescent prototype'); }} style={{
              position: 'absolute', left: '50%', top: '50%', transform: 'translate(-50%, -50%)',
              display: 'inline-flex', alignItems: 'center', gap: 10, minHeight: 52, padding: '0 26px', borderRadius: 999, cursor: 'pointer',
              background: C.gold, color: C.ink, border: `2px solid ${C.ink}`, boxShadow: `4px 4px 0 ${C.ink}`,
              fontFamily: F.label, fontSize: 13, fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase',
            }}>
              <svg width="14" height="14" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4l13 8-13 8z" fill="currentColor" /></svg>
              Try it here
            </button>
          </>
        )}
      </div>
    </div>
  );
};

const Card = ({ c, i }) => (
  <article style={{
    height: '100%', background: c.hot ? C.gold : C.card, color: C.ink, border: `2px solid ${C.ink}`,
    borderRadius: 12, padding: '22px 22px 24px', display: 'flex', flexDirection: 'column', gap: 10,
  }}>
    <span style={{ fontFamily: F.label, fontSize: 11, fontWeight: 700, letterSpacing: '0.16em', color: c.hot ? C.ink : C.matcha }}>
      {String(i + 1).padStart(2, '0')} · {c.title.toUpperCase()}
    </span>
    <h3 style={{ margin: 0, fontFamily: F.display, fontWeight: 400, fontSize: 25, lineHeight: 1.15 }}>{c.head}</h3>
    {c.body && <p style={{ margin: 0, fontFamily: F.body, fontSize: 18, lineHeight: 1.5 }}>{c.body}</p>}
    {c.chips && (
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
        {c.chips.map((x) => (
          <span key={x} style={{ fontFamily: F.label, fontSize: 12, fontWeight: 600, padding: '5px 10px', borderRadius: 999, border: `1.5px solid ${C.ink}`, background: C.paper }}>{x}</span>
        ))}
      </div>
    )}
    {c.bullets && (
      <ul style={{ margin: 0, padding: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 6 }}>
        {c.bullets.map((x) => (
          <li key={x} style={{ display: 'flex', gap: 10, alignItems: 'baseline', fontFamily: F.body, fontSize: 18, lineHeight: 1.4 }}>
            <span aria-hidden="true" style={{ flexShrink: 0, width: 8, height: 8, borderRadius: '50%', background: C.red, transform: 'translateY(-1px)' }} />{x}
          </li>
        ))}
      </ul>
    )}
  </article>
);

const TILT = ['-2deg', '1.5deg', '-1deg'];

export const StoryPage = ({ id }) => {
  const s = STORIES[id];
  const f = FEATURED.stories.find((x) => x.id === id);
  useEffect(() => { if (s) note(`story-${id}`, `Read the ${s.name} story`); }, [id, s]);

  if (!s) {
    return (
      <section style={{ padding: '120px 24px', textAlign: 'center' }}>
        <p style={{ fontFamily: F.body, fontSize: 22 }}>That story is not on the shelf.</p>
        <BackLink href="#featured">Back to the shop</BackLink>
      </section>
    );
  }

  return (
    <article style={{ background: C.matcha, color: C.paper, padding: '40px 24px 104px', minHeight: '80vh' }}>
      <div style={{ maxWidth: 1240, margin: '0 auto' }}>
        <BackLink href={`#story-${id}`} light>Back to the shop</BackLink>

        <Reveal style={{ marginTop: 36 }}>
          <span style={{ fontFamily: F.label, fontSize: 12, fontWeight: 600, letterSpacing: '0.16em', textTransform: 'uppercase', color: C.sageDim }}>{s.label}</span>
          <div style={{ marginTop: 14, display: 'flex', flexWrap: 'wrap', alignItems: 'flex-end', gap: '12px 28px' }}>
            <h1 style={{ margin: 0, fontFamily: F.display, fontWeight: 400, fontSize: 'clamp(56px, 10vw, 128px)', lineHeight: 0.9, letterSpacing: '-0.02em' }}>{s.name}.</h1>
            {s.status && (
              <span style={{
                marginBottom: 14, display: 'inline-flex', alignItems: 'center', gap: 8, padding: '6px 14px', borderRadius: 999,
                background: C.gold, color: C.ink, fontFamily: F.label, fontSize: 11, fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase',
              }}><span style={{ width: 8, height: 8, borderRadius: '50%', background: C.red }} />{s.status}</span>
            )}
          </div>
          <p style={{ margin: '18px 0 0', fontFamily: F.body, fontStyle: 'italic', fontSize: 'clamp(22px, 2.6vw, 30px)' }}>{s.tagline}</p>
          <p style={{ margin: '10px 0 0', fontFamily: F.label, fontSize: 12, fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', color: C.sageDim }}>{s.meta}</p>
          {f && (
            <div style={{ marginTop: 24, display: 'flex', flexWrap: 'wrap', alignItems: 'flex-start', gap: '8px 28px' }}>
              <BrassLabel items={f.skills} style={{ marginTop: 22 }} />
              <ShowsTag label={FEATURED.showsLabel} value={f.shows} line={f.showsLine} />
            </div>
          )}
        </Reveal>

        {s.embed && <Reveal style={{ marginTop: 44 }}><LivePreview s={s} /></Reveal>}

        {s.photos && (
          <div style={{ marginTop: 48, display: 'flex', flexWrap: 'wrap', gap: 28, justifyContent: 'center' }}>
            {s.photos.map((p, i) => (
              <Reveal key={p.src} delay={i * 90}>
                <figure style={{
                  margin: 0, width: 'min(320px, 84vw)', background: C.card, color: C.ink, padding: '10px 10px 14px', border: `1.5px solid ${C.ink}`,
                  transform: `rotate(${TILT[i % 3]})`, boxShadow: '0 10px 22px rgba(5,11,20,0.3)',
                }}>
                  <Photo src={p.src} alt={p.caption} style={{ height: 220 }} />
                  <figcaption style={{ marginTop: 8, fontFamily: F.hand, fontSize: 24, textAlign: 'center' }}>{p.caption}</figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        )}

        <p style={{ margin: '48px 0 0', fontFamily: F.body, fontSize: 20, lineHeight: 1.5 }}>{s.role}</p>

        <div style={{ marginTop: 20, display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))', gap: 20 }}>
          {s.sections.map((c, i) => (
            <Reveal key={c.title} delay={i * 60}><Card c={c} i={i} /></Reveal>
          ))}
        </div>

        {s.quotes && (
          <div style={{ marginTop: 56, display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))', gap: 24 }}>
            {s.quotes.map((q, i) => (
              <Reveal key={q.name} delay={i * 80}>
                <figure style={{
                  margin: 0, height: '100%', background: C.card, color: C.ink, border: `2px solid ${C.ink}`, padding: '20px 20px 16px',
                  display: 'flex', flexDirection: 'column', gap: 12, boxShadow: `5px 5px 0 ${[C.gold, C.red, C.sage, C.sky][i % 4]}`,
                }}>
                  <span style={{ fontFamily: F.label, fontSize: 10, fontWeight: 600, letterSpacing: '0.2em', color: C.muted }}>{i === 0 ? 'LETTER' : 'POSTCARD'}</span>
                  <blockquote style={{ margin: 0, fontFamily: F.body, fontStyle: 'italic', fontSize: 18, lineHeight: 1.5, flex: 1 }}>“{q.quote}”</blockquote>
                  <figcaption style={{ fontFamily: F.body, fontSize: 15, color: C.muted, borderTop: `1px dashed ${C.sageDim}`, paddingTop: 10 }}>{q.name} · {q.role}</figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        )}

        <div style={{ marginTop: 44, display: 'flex', flexWrap: 'wrap', gap: '12px 32px', alignItems: 'center' }}>
          {s.links.map((l) => <ArrowLink key={l.label} href={l.href} external diagonal gap={16}>{l.label}</ArrowLink>)}
        </div>
        <div style={{ marginTop: 56 }}>
          <BackLink href={`#story-${id}`} light>Back to the shop</BackLink>
        </div>
      </div>
    </article>
  );
};
