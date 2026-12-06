import React, { useEffect, useState } from 'react';
import { C, F, R, arch } from '../theme';
import { FEATURED } from '../data';
import { ArrowLink, Arrow, Photo, BrassLabel, BackLink, QuiescentCover } from './ui';
import { Byline, Kicker } from './Featured';
import { note } from '../track';

const COL = 700; // reading column width

/* The live prototype, framed like a browser window. Click "Try it here" to use it in place. */
const LivePreview = ({ b }) => {
  const [live, setLive] = useState(false);
  return (
    <figure style={{ margin: '40px 0' }}>
      <div style={{ background: C.card, border: `3px solid ${C.ink}`, borderRadius: R.lg, boxShadow: `8px 8px 0 ${C.ink}`, overflow: 'hidden' }}>
        <div style={{ height: 38, background: C.glass, borderBottom: `2px solid ${C.ink}`, display: 'flex', alignItems: 'center', gap: 6, padding: '0 12px' }}>
          {[C.red, C.gold, C.sage].map((c) => <span key={c} style={{ width: 11, height: 11, borderRadius: '50%', background: c, border: `1.5px solid ${C.ink}` }} />)}
          <span style={{
            flex: 1, minWidth: 0, margin: '0 10px', height: 24, borderRadius: 12, background: C.card, border: `1px solid ${C.sageDim}`,
            display: 'flex', alignItems: 'center', padding: '0 12px', fontFamily: F.label, fontSize: 12, color: C.muted,
            whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis',
          }}>{b.label}</span>
          <a href={b.src} target="_blank" rel="noreferrer" aria-label="Open the prototype in a new tab" style={{ color: C.ink, display: 'inline-flex', padding: 6 }}>
            <Arrow size={16} diagonal />
          </a>
        </div>
        <div style={{ position: 'relative', aspectRatio: '16 / 10', maxWidth: '100%' }}>
          {live ? (
            <iframe src={b.src} title="Live prototype" loading="lazy"
              style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', border: 0, background: C.card }} />
          ) : (
            <>
              <QuiescentCover height="100%" style={{ position: 'absolute', inset: 0 }} />
              <button type="button" onClick={() => { setLive(true); note('live-quiescent', 'Tried the Quiescent prototype'); }} style={{
                position: 'absolute', left: '50%', bottom: '12%', transform: 'translateX(-50%)',
                display: 'inline-flex', alignItems: 'center', gap: 10, minHeight: 50, padding: '0 24px', borderRadius: 999, cursor: 'pointer',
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
      {b.caption && <figcaption style={{ marginTop: 12, fontFamily: F.body, fontStyle: 'italic', fontSize: 16, color: C.muted, textAlign: 'center' }}>{b.caption}</figcaption>}
    </figure>
  );
};


/* ---------- Diagrams ---------- */
const Fig = ({ title, caption, children }) => (
  <figure style={{ margin: '36px 0' }}>
    <div style={{ background: C.paper, border: `2px solid ${C.ink}`, borderRadius: R.lg, boxShadow: `6px 6px 0 ${C.matcha}`, padding: 'clamp(18px, 3vw, 28px)' }}>
      {title && <div style={{ marginBottom: 18, fontFamily: F.label, fontSize: 12, fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', color: C.matcha }}>{title}</div>}
      {children}
    </div>
    {caption && <figcaption style={{ marginTop: 12, fontFamily: F.body, fontStyle: 'italic', fontSize: 16, color: C.muted, textAlign: 'center' }}>{caption}</figcaption>}
  </figure>
);

const Num = ({ n, on }) => (
  <span aria-hidden="true" style={{
    flexShrink: 0, width: 32, height: 32, borderRadius: '50%', background: on ? C.gold : C.card, border: `2px solid ${C.ink}`,
    display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: F.label, fontSize: 13, fontWeight: 700, position: 'relative', zIndex: 1,
  }}>{n}</span>
);

/* A process with notes: numbered stops on a rail */
const Flow = ({ b }) => (
  <Fig title={b.title} caption={b.caption}>
    <ol style={{ margin: 0, padding: 0, listStyle: 'none', position: 'relative' }}>
      <span aria-hidden="true" style={{ position: 'absolute', left: 15, top: 16, bottom: 16, width: 2, background: C.ink, opacity: 0.25 }} />
      {b.steps.map((x, i) => (
        <li key={x.title} style={{ display: 'flex', gap: 16, alignItems: 'flex-start', paddingBottom: i === b.steps.length - 1 ? 0 : 18 }}>
          <Num n={i + 1} on={i === b.steps.length - 1} />
          <div style={{ flex: 1, minWidth: 0, background: C.card, border: `1.5px solid ${C.ink}`, borderRadius: R.md, padding: '10px 16px' }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'baseline', gap: '2px 10px' }}>
              <span style={{ fontFamily: F.label, fontSize: 15, fontWeight: 700 }}>{x.title}</span>
              {x.when && <span style={{ fontFamily: F.label, fontSize: 11, fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: C.red }}>{x.when}</span>}
            </div>
            {x.note && <div style={{ marginTop: 4, fontFamily: F.body, fontSize: 16, lineHeight: 1.5, color: C.inkSoft }}>{x.note}</div>}
            {x.items && (
              <ul style={{ margin: '10px 0 2px', padding: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 8 }}>
                {x.items.map((it) => (
                  <li key={it.title} style={{ background: C.paper, borderRadius: R.sm, padding: '8px 12px', fontFamily: F.body, fontSize: 15, lineHeight: 1.45, color: C.inkSoft }}>
                    <strong style={{ fontFamily: F.label, fontSize: 13, color: C.ink }}>{it.title}</strong>{it.note && <> · {it.note}</>}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </li>
      ))}
    </ol>
  </Fig>
);

const Chevron = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true" style={{ flexShrink: 0, color: C.ink, opacity: 0.6 }}>
    <path d="M5 12h13M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/* A short sequence: pills joined by arrows, wrapping on small screens */
const Chips = ({ b }) => (
  <Fig title={b.title} caption={b.caption}>
    <ol style={{ margin: 0, padding: 0, listStyle: 'none', display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '12px 8px' }}>
      {b.steps.map((x, i) => (
        <li key={x} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span style={{
            display: 'inline-flex', alignItems: 'center', gap: 8, padding: '7px 14px 7px 8px', borderRadius: R.pill,
            background: b.hi === i ? C.gold : C.card, border: `2px solid ${C.ink}`, fontFamily: F.label, fontSize: 14, fontWeight: 600, whiteSpace: 'nowrap',
          }}>
            <span aria-hidden="true" style={{ width: 22, height: 22, borderRadius: '50%', background: C.matcha, color: C.card, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, fontWeight: 700 }}>{i + 1}</span>
            {x}
          </span>
          {(i < b.steps.length - 1 || b.loop) && <Chevron />}
        </li>
      ))}
      {b.loop && (
        <li style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '7px 14px', borderRadius: R.pill, border: `2px dashed ${C.ink}`, fontFamily: F.label, fontSize: 14, fontWeight: 600, color: C.inkSoft }}>
          <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 12a8 8 0 1 1-2.3-5.6M20 4v5h-5" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
          {b.loop}
        </li>
      )}
    </ol>
  </Fig>
);

const Node = ({ x, hi, full }) => (
  <div style={{
    background: hi ? C.gold : C.card, border: `2px solid ${C.ink}`, borderRadius: R.md, padding: '12px 16px', textAlign: 'center',
    boxShadow: hi ? `4px 4px 0 ${C.ink}` : 'none', position: 'relative', zIndex: 1, height: full ? '100%' : undefined,
  }}>
    <div style={{ fontFamily: F.label, fontSize: 15, fontWeight: 700 }}>{x.title}</div>
    {x.note && <div style={{ marginTop: 4, fontFamily: F.body, fontSize: 15, lineHeight: 1.45, color: C.inkSoft }}>{x.note}</div>}
  </div>
);

const Stem = ({ h = 22, className }) => <span aria-hidden="true" className={className} style={{ display: 'block', width: 2, height: h, margin: '0 auto', background: C.ink }} />;

/* Peer teams under one board, how one team coordinates the rest, and what everyone shares on event day */
const Teams = ({ b }) => {
  const n = b.peers.length;
  return (
    <Fig title={b.title} caption={b.caption}>
      <div style={{ maxWidth: 320, margin: '0 auto' }}><Node x={b.top} /></div>
      <Stem />
      <div style={{ position: 'relative' }}>
        <span className="org-bar" aria-hidden="true" style={{ position: 'absolute', top: 0, left: `calc(100% / ${2 * n})`, right: `calc(100% / ${2 * n})`, height: 2, background: C.ink }} />
        <div className="org-kids" style={{ display: 'grid', gridTemplateColumns: `repeat(${n}, 1fr)`, gap: 8 }}>
          {b.peers.map((k) => (
            <div key={k.title} style={{ display: 'flex', flexDirection: 'column' }}>
              <Stem h={16} className="org-stem" />
              <div style={{ flex: 1 }}>
                <div style={{
                  height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: '10px 6px',
                  background: k.hi ? C.gold : C.card, border: `2px solid ${C.ink}`, borderRadius: R.md, boxShadow: k.hi ? `3px 3px 0 ${C.ink}` : 'none',
                  fontFamily: F.label, fontSize: 13, fontWeight: 700, lineHeight: 1.25,
                }}>{k.title}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div style={{ marginTop: 22, background: C.card, border: `2px solid ${C.ink}`, borderRadius: R.md, padding: '14px 16px' }}>
        <div style={{ fontFamily: F.label, fontSize: 13, fontWeight: 700 }}>{b.collab.title}</div>
        <ul style={{ margin: '10px 0 0', padding: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 8 }}>
          {b.collab.items.map((x) => (
            <li key={x.team} style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '4px 10px', fontFamily: F.body, fontSize: 16, lineHeight: 1.45 }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontFamily: F.label, fontSize: 12, fontWeight: 700 }}>
                <span style={{ padding: '3px 9px', borderRadius: R.pill, background: C.gold, border: `1.5px solid ${C.ink}` }}>Community</span>
                <svg width="22" height="12" viewBox="0 0 22 12" aria-label="works with"><path d="M1 6h20M5 2 1 6l4 4M17 2l4 4-4 4" fill="none" stroke={C.ink} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
                <span style={{ padding: '3px 9px', borderRadius: R.pill, background: C.paper, border: `1.5px solid ${C.ink}` }}>{x.team}</span>
              </span>
              <span style={{ color: C.inkSoft }}>{x.note}</span>
            </li>
          ))}
        </ul>
      </div>
      {b.band && (
        <div style={{ marginTop: 12, padding: '10px 16px', borderRadius: R.pill, background: C.matcha, color: C.card, textAlign: 'center', fontFamily: F.label, fontSize: 13, fontWeight: 700, letterSpacing: '0.04em' }}>{b.band}</div>
      )}
    </Fig>
  );
};

/* Before/after bars. Each chart has its own scale, side by side, never one shared axis */
const Bars = ({ b }) => (
  <Fig title={b.title} caption={b.caption}>
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 180px), 1fr))', gap: '24px 28px' }}>
      {b.charts.map((c) => (
        <div key={c.label}>
          <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: 8 }}>
            <span style={{ fontFamily: F.label, fontSize: 14, fontWeight: 700 }}>{c.label}</span>
            {c.hint && <span style={{ fontFamily: F.label, fontSize: 11, fontWeight: 600, color: C.muted }}>{c.hint}</span>}
          </div>
          <div role="list" style={{ marginTop: 12, display: 'flex', flexDirection: 'column', gap: 12 }}>
            {c.rows.map((r) => (
              <div key={r.l} role="listitem" title={`${r.l}: ${r.txt}`} aria-label={`${r.l}: ${r.txt}`}>
                <div style={{ fontFamily: F.label, fontSize: 12, fontWeight: 600, color: C.inkSoft }}>{r.l}</div>
                <div style={{ marginTop: 4, display: 'flex', alignItems: 'center', gap: 10 }}>
                  <span style={{ flex: 1, height: 22, background: C.card, borderRadius: 4, overflow: 'hidden', boxShadow: `inset 0 0 0 1px ${C.sageDim}` }}>
                    <span style={{ display: 'block', height: '100%', width: `${(r.v / c.max) * 100}%`, background: r.hi ? C.matcha : C.sageDim, borderRadius: 4 }} />
                  </span>
                  <span style={{ width: 86, flexShrink: 0, whiteSpace: 'nowrap', fontFamily: F.display, fontSize: 20, lineHeight: 1, color: C.ink }}>{r.txt}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  </Fig>
);

/* An automated pipeline: automations that run agents, with human gates between them */
const Down = ({ label }) => (
  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10, padding: '6px 0' }}>
    <svg width="14" height="26" viewBox="0 0 14 26" aria-hidden="true"><path d="M7 1v22M2 18l5 6 5-6" fill="none" stroke={C.ink} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
    {label && <span style={{ fontFamily: F.label, fontSize: 12, fontWeight: 600, color: C.muted }}>{label}</span>}
  </div>
);

const Tag = ({ children, bg = C.paper }) => (
  <span style={{ flexShrink: 0, padding: '2px 9px', borderRadius: R.pill, background: bg, border: `1.5px solid ${C.ink}`, fontFamily: F.label, fontSize: 11, fontWeight: 700, letterSpacing: '0.04em', whiteSpace: 'nowrap' }}>{children}</span>
);

const Pipeline = ({ b }) => (
  <Fig title={b.title} caption={b.caption}>
    {b.before && (
      <div style={{ marginBottom: 18, padding: '10px 14px', borderRadius: R.md, border: `1.5px dashed ${C.sageDim}`, display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '6px 10px', color: C.muted }}>
        <Tag>{b.before.label}</Tag>
        <span style={{ fontFamily: F.label, fontSize: 13, fontWeight: 600, textDecoration: 'line-through' }}>{b.before.steps.join(' → ')}</span>
        <span style={{ fontFamily: F.body, fontSize: 14, fontStyle: 'italic' }}>{b.before.note}</span>
      </div>
    )}
    {b.stages.map((st, i) => (
      <React.Fragment key={st.name}>
        {i > 0 && <Down label={st.via} />}
        {st.agents ? (
          <div style={{ border: `2px dashed ${C.ink}`, borderRadius: R.lg, padding: 14, background: C.card }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '6px 10px' }}>
              <Tag bg={C.sage}>{st.label}</Tag>
              <span style={{ fontFamily: F.label, fontSize: 15, fontWeight: 700 }}>{st.name}</span>
              {st.when && <span style={{ fontFamily: F.label, fontSize: 11, fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: C.red }}>{st.when}</span>}
            </div>
            <div className="pipe-agents" style={{ marginTop: 12, display: 'flex', alignItems: 'stretch', gap: 8 }}>
              {st.agents.map((a, k) => (
                <React.Fragment key={a.name}>
                  {k > 0 && <span className="pipe-arrow" aria-hidden="true" style={{ display: 'flex', alignItems: 'center' }}><Chevron /></span>}
                  <div style={{ flex: 1, minWidth: 0, background: C.paper, border: `1.5px solid ${C.ink}`, borderRadius: R.md, padding: '10px 12px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                      <Tag bg={C.card}>{a.label}</Tag>
                      <span style={{ fontFamily: F.label, fontSize: 14, fontWeight: 700 }}>{a.name}</span>
                    </div>
                    <div style={{ marginTop: 6, fontFamily: F.body, fontSize: 15, lineHeight: 1.45, color: C.inkSoft }}>{a.note}</div>
                  </div>
                </React.Fragment>
              ))}
            </div>
          </div>
        ) : (
          <div style={{ maxWidth: 460, margin: '0 auto', background: C.gold, border: `2px solid ${C.ink}`, borderRadius: R.pill, boxShadow: `3px 3px 0 ${C.ink}`, padding: '10px 22px', textAlign: 'center' }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, fontFamily: F.label, fontSize: 14, fontWeight: 700 }}>
              <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="4" fill="none" stroke="currentColor" strokeWidth="2.2" /><path d="M4 21c1-4.5 4.5-6.5 8-6.5s7 2 8 6.5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" /></svg>
              {st.name}
            </div>
            {st.note && <div style={{ marginTop: 2, fontFamily: F.body, fontSize: 14, lineHeight: 1.4 }}>{st.note}</div>}
          </div>
        )}
      </React.Fragment>
    ))}
  </Fig>
);

/* One card per job: the job, the tool picked, and why */
const Tools = ({ b }) => (
  <Fig title={b.title} caption={b.caption}>
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 190px), 1fr))', gap: 12 }}>
      {b.items.map((x) => (
        <div key={x.job} style={{ background: C.card, border: `2px solid ${C.ink}`, borderRadius: R.md, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
          <div style={{ padding: '10px 14px', borderBottom: `1.5px solid ${C.ink}`, fontFamily: F.label, fontSize: 11, fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: C.matcha }}>{x.job}</div>
          <div style={{ padding: '12px 14px 14px', display: 'flex', flexDirection: 'column', gap: 8, flex: 1 }}>
            <span style={{ alignSelf: 'flex-start', padding: '4px 12px', borderRadius: R.pill, background: C.gold, border: `1.5px solid ${C.ink}`, fontFamily: F.label, fontSize: 13, fontWeight: 700 }}>{x.tool}</span>
            <span style={{ fontFamily: F.body, fontSize: 15, lineHeight: 1.45, color: C.inkSoft }}>{x.why}</span>
          </div>
        </div>
      ))}
    </div>
  </Fig>
);

const TILT = ['-2deg', '1.5deg', '-1deg'];

/* One block of the post body */
const Block = ({ b }) => {
  switch (b.t) {
    case 'h':
      return <h2 style={{ margin: '44px 0 14px', fontFamily: F.display, fontWeight: 400, fontSize: 'clamp(26px, 3.4vw, 32px)', lineHeight: 1.15 }}>{b.text}</h2>;
    case 'h3':
      return <h3 style={{ margin: '30px 0 10px', fontFamily: F.label, fontSize: 14, fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: C.matcha }}>{b.text}</h3>;
    case 'list':
      return (
        <ul style={{ margin: '0 0 26px', padding: '18px 22px', listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 12, background: C.paper, borderRadius: R.lg }}>
          {b.items.map((x) => (
            <li key={x} style={{ display: 'flex', gap: 12, alignItems: 'baseline', fontFamily: F.body, fontSize: 19, lineHeight: 1.55 }}>
              <span aria-hidden="true" style={{ flexShrink: 0, width: 8, height: 8, borderRadius: '50%', background: C.red, transform: 'translateY(-2px)' }} />{x}
            </li>
          ))}
        </ul>
      );
    case 'quote':
      return (
        <blockquote style={{ margin: '36px 0', padding: '22px 26px', background: C.paper, borderRadius: R.lg, borderLeft: `6px solid ${C.red}` }}>
          <p style={{ margin: 0, fontFamily: F.body, fontStyle: 'italic', fontSize: 'clamp(22px, 2.8vw, 27px)', lineHeight: 1.45 }}>“{b.text}”</p>
          {b.by && <footer style={{ marginTop: 10, fontFamily: F.label, fontSize: 12, fontWeight: 600, letterSpacing: '0.06em', color: C.muted }}>{b.by}</footer>}
        </blockquote>
      );
    case 'stats':
      return (
        <div style={{ margin: '32px 0', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 180px), 1fr))', gap: 14 }}>
          {b.items.map((x) => (
            <div key={x.l} style={{ background: C.card, border: `2px solid ${C.ink}`, borderRadius: R.lg, padding: '16px 20px', boxShadow: `4px 4px 0 ${C.gold}` }}>
              <div style={{ fontFamily: F.display, fontSize: 'clamp(26px, 3vw, 32px)', lineHeight: 1.05 }}>{x.n}</div>
              <div style={{ marginTop: 6, fontFamily: F.label, fontSize: 12, fontWeight: 600, color: C.muted }}>{x.l}</div>
            </div>
          ))}
        </div>
      );
    case 'photos': {
      // a row of prints at one height, each at its own shape, never cropped. Wider than the text column so they stay big
      const sum = b.items.reduce((t, p) => t + (p.w || 4) / (p.h || 3), 0);
      return (
        <div className="st-photos" style={{ '--w': `min(${Math.round(Math.min(1040, 440 * sum))}px, calc(100vw - 40px))` }}>
          {b.items.map((p, i) => (
            <figure key={p.src} style={{ flex: `${(p.w || 4) / (p.h || 3)} 1 0`, aspectRatio: `${p.w || 4} / ${p.h || 3}`, '--t': TILT[i % 3] }}>
              <img src={p.src} alt={p.caption} loading="lazy" decoding="async" />
            </figure>
          ))}
        </div>
      );
    }
    case 'flow':
      return <Flow b={b} />;
    case 'chips':
      return <Chips b={b} />;
    case 'bars':
      return <Bars b={b} />;
    case 'pipeline':
      return <Pipeline b={b} />;
    case 'tools':
      return <Tools b={b} />;
    case 'teams':
      return <Teams b={b} />;
    case 'embed':
      return <LivePreview b={b} />;
    default:
      return <p style={{ margin: '0 0 22px', fontFamily: F.body, fontSize: 20, lineHeight: 1.7 }}>{b.text}</p>;
  }
};

export const StoryPage = ({ id }) => {
  const s = FEATURED.stories.find((x) => x.id === id);
  useEffect(() => { if (s) note(`story-${id}`, `Read: ${s.title}`); }, [id, s]);

  if (!s) {
    return (
      <section style={{ padding: '120px 24px', textAlign: 'center' }}>
        <p style={{ fontFamily: F.body, fontSize: 22 }}>That story is not on the shelf.</p>
        <BackLink href="#featured">Back to the shop</BackLink>
      </section>
    );
  }

  const others = FEATURED.stories.filter((x) => x.id !== id);

  return (
    <article style={{ background: C.card, color: C.ink, padding: '32px 24px 96px' }}>
      <div style={{ maxWidth: COL, margin: '0 auto' }}>
        <BackLink href={`#story-${id}`}>Back to the shop</BackLink>

        <header style={{ marginTop: 32 }}>
          <Kicker s={s} />
          <h1 style={{ margin: '14px 0 0', fontFamily: F.display, fontWeight: 400, fontSize: 'clamp(40px, 6.5vw, 64px)', lineHeight: 1.02, letterSpacing: '-0.015em' }}>{s.title}</h1>
          <p style={{ margin: '16px 0 0', fontFamily: F.body, fontSize: 'clamp(20px, 2.4vw, 24px)', lineHeight: 1.4, color: C.inkSoft }}>{s.dek}</p>
          <div style={{ marginTop: 24, padding: '14px 0', borderTop: `1px solid ${C.sageDim}`, borderBottom: `1px solid ${C.sageDim}` }}>
            <Byline s={s} size={40} />
          </div>
          <p style={{ margin: '14px 0 0', fontFamily: F.label, fontSize: 12, fontWeight: 600, letterSpacing: '0.06em', textTransform: 'uppercase', color: C.matcha }}>{s.meta}</p>
        </header>
      </div>

      <div style={{ maxWidth: 900, margin: '32px auto 40px', border: `3px solid ${C.ink}`, borderRadius: arch('min(240px, 40vw)', R.lg), overflow: 'hidden' }}>
        {s.cover === 'quiescent' ? <QuiescentCover height="clamp(220px, 34vw, 380px)" /> : <Photo src={s.cover} alt="" pos={s.coverPos} style={{ height: 'clamp(240px, 40vw, 460px)' }} />}
      </div>

      <div style={{ maxWidth: COL, margin: '0 auto' }}>
        {s.body.map((b, i) => <Block key={i} b={b} />)}

        <div style={{ marginTop: 40 }}><BrassLabel items={s.skills} /></div>

        {s.links?.length > 0 && (
          <div style={{ marginTop: 32, display: 'flex', flexWrap: 'wrap', gap: '8px 28px' }}>
            {s.links.map((l) => <ArrowLink key={l.label} href={l.href} external diagonal gap={16} style={{ fontSize: 12 }}>{l.label}</ArrowLink>)}
          </div>
        )}

        {s.comments && (
          <section aria-label={s.commentsLabel} style={{ marginTop: 56, borderTop: `2px solid ${C.ink}`, paddingTop: 20 }}>
            <h2 style={{ margin: 0, fontFamily: F.label, fontSize: 13, fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase' }}>
              {s.commentsLabel} <span style={{ color: C.muted }}>· {s.comments.length}</span>
            </h2>
            <div style={{ marginTop: 16, display: 'flex', flexDirection: 'column' }}>
              {s.comments.map((c, i) => (
                <div key={c.name} style={{ display: 'flex', gap: 14, padding: '16px 0', borderTop: i ? `1px solid ${C.sageDim}` : 'none' }}>
                  <span aria-hidden="true" style={{
                    flexShrink: 0, width: 38, height: 38, borderRadius: '50%', background: [C.gold, C.sage, C.sky][i % 3], border: `1.5px solid ${C.ink}`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: F.display, fontSize: 18,
                  }}>{c.name[0]}</span>
                  <div>
                    <div style={{ fontFamily: F.label, fontSize: 13 }}><strong>{c.name}</strong> <span style={{ color: C.muted }}>· {c.role}</span></div>
                    <p style={{ margin: '6px 0 0', fontFamily: F.body, fontSize: 18, lineHeight: 1.55 }}>{c.quote}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* keep reading */}
        <section style={{ marginTop: 64, borderTop: `2px solid ${C.ink}`, paddingTop: 20 }}>
          <h2 style={{ margin: 0, fontFamily: F.label, fontSize: 13, fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase' }}>Keep reading</h2>
          <div style={{ marginTop: 8 }}>
            {others.map((o) => (
              <a key={o.id} href={`#/story/${o.id}`} className="arrow-link" style={{ display: 'flex', alignItems: 'center', gap: 16, padding: '16px 0', borderBottom: `1px solid ${C.sageDim}`, textDecoration: 'none', color: C.ink }}>
                <span style={{ flex: 1 }}>
                  <span style={{ display: 'block' }}><Kicker s={o} /></span>
                  <span style={{ display: 'block', marginTop: 4, fontFamily: F.display, fontSize: 24, lineHeight: 1.15 }}>{o.title}</span>
                </span>
                <Arrow size={18} />
              </a>
            ))}
          </div>
        </section>

        <div style={{ marginTop: 40 }}>
          <BackLink href={`#story-${id}`}>Back to the shop</BackLink>
        </div>
      </div>
    </article>
  );
};

export const STORY_CSS = `
.st-photos { width: var(--w); position: relative; left: 50%; translate: -50% 0; margin: 44px 0; display: flex; gap: clamp(12px, 1.6vw, 20px); align-items: flex-start; }
.st-photos figure { margin: 0; min-width: 0; background: ${C.card}; padding: 8px; border: 1.5px solid ${C.ink}; border-radius: ${R.sm}px; box-sizing: content-box;
  rotate: var(--t); box-shadow: 0 10px 22px rgba(15,32,56,.16); transition: rotate .3s, translate .3s; }
.st-photos figure:hover { rotate: 0deg; translate: 0 -4px; }
.st-photos img { width: 100%; height: 100%; object-fit: cover; display: block; border-radius: 3px; }
@media (max-width: 640px) {
  .st-photos { flex-direction: column; align-items: stretch; gap: 22px; }
  .st-photos figure { flex: none !important; width: auto; }
}
@media (prefers-reduced-motion: reduce) { .st-photos figure { transition: none; } }
`;
