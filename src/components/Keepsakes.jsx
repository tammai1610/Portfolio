import React, { useEffect, useMemo, useRef, useState } from 'react';
import { C, F, R } from '../theme';
import { KEEPSAKES as K } from '../data';

/* Pacing for the read-aloud reveal (ms) */
const STEP = 26;       // between words
const SENTENCE = 140;  // extra pause after . ! ?
const PARAGRAPH = 220; // extra pause between paragraphs
const MARK_LAG = 120;  // the marker starts once its word has mostly faded in

/* "**word**" marks a highlight. A unit is what animates as one piece:
   a plain word, a highlight (even if it is several words), and any punctuation stuck to it. */
const toUnits = (text) => {
  const units = [];
  let cur = [];
  text.split(/\*\*(.+?)\*\*/).forEach((seg, i) => {
    if (i % 2) { cur.push({ text: seg, hl: true }); return; }
    seg.split(/(\s+)/).forEach((part) => {
      if (!part) return;
      if (/^\s+$/.test(part)) { if (cur.length) units.push(cur); cur = []; } else cur.push({ text: part });
    });
  });
  if (cur.length) units.push(cur);
  return units;
};

const plain = (text) => text.replace(/\*\*/g, '');

/* Works out each unit's delay once: words, sentence pauses and paragraph pauses */
const useTimeline = (paragraphs) => useMemo(() => {
  let t = 0;
  return paragraphs.map((p, pi) => {
    if (pi > 0) t += PARAGRAPH;
    return toUnits(p).map((pieces) => {
      const at = t;
      t += STEP;
      if (/[.!?]["”’)]*$/.test(pieces[pieces.length - 1].text)) t += SENTENCE;
      return { pieces, at };
    });
  });
}, [paragraphs]);

export const KeepsakesNote = () => {
  const ref = useRef(null);
  const [on, setOn] = useState(false);
  const timeline = useTimeline(K.paragraphs);

  useEffect(() => {
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) { setOn(true); return undefined; }
    const el = ref.current;
    if (!el || !('IntersectionObserver' in window)) { setOn(true); return undefined; }
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setOn(true); obs.disconnect(); }
    }, { threshold: 0.3 });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <section id="note" aria-labelledby="note-label" style={{ width: '100%', display: 'flex', justifyContent: 'center', scrollMarginTop: 90 }}>
      <div ref={ref} className={`keep-note${on ? ' is-on' : ''}`} style={{ position: 'relative', width: '100%', transform: 'rotate(-0.6deg)' }}>
        {/* the pin holding the note to the counter */}
        <span aria-hidden="true" style={{ position: 'absolute', top: -12, left: '50%', marginLeft: -11, width: 22, height: 22, borderRadius: '50%', background: C.red, border: `2.5px solid ${C.ink}`, zIndex: 1 }} />
        <div className="keep-paper" style={{
          border: `2px solid ${C.ink}`, borderRadius: R.md, boxShadow: `8px 8px 0 ${C.sand}`,
          padding: 'clamp(24px, 4vw, 32px) clamp(20px, 3.4vw, 34px) clamp(22px, 3.4vw, 28px)', color: C.ink,
        }}>
          <h2 id="note-label" style={{ margin: '0 0 14px', fontFamily: F.label, fontSize: 11, fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', color: C.muted }}>{K.label}</h2>
          {timeline.map((units, pi) => (
            <p key={pi} style={{ margin: pi ? '12px 0 0' : 0, fontFamily: F.body, fontSize: 'clamp(17px, 1.5vw, 18px)', lineHeight: 1.6 }}>
              {/* what screen readers get: the paragraph as one normal sentence run */}
              <span className="sr-only">{plain(K.paragraphs[pi])}</span>
              {/* what sighted readers see: the same words, revealed one by one */}
              <span aria-hidden="true">
                {units.map(({ pieces, at }, ui) => (
                  <React.Fragment key={ui}>
                    {ui > 0 && ' '}
                    <span className="kn-w" style={{ '--d': `${at}ms` }}>
                      {pieces.map((x, k) => (x.hl
                        ? <span key={k} className="kn-hl" style={{ '--hd': `${at + MARK_LAG}ms` }}>{x.text}</span>
                        : <React.Fragment key={k}>{x.text}</React.Fragment>))}
                    </span>
                  </React.Fragment>
                ))}
              </span>
            </p>
          ))}
        </div>
      </div>
    </section>
  );
};

/* Styles for the note and the hero. Kept here so the effect lives in one file. */
export const KEEPSAKES_CSS = `
.sr-only { position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; border: 0; }

/* soft paper: warm card, faint fibers, a little light at the top */
.keep-paper {
  background-color: #FFFCF4;
  background-image:
    radial-gradient(ellipse at 50% 0%, rgba(255,255,255,.9), transparent 60%),
    repeating-linear-gradient(17deg, rgba(154,107,63,.022) 0 1px, transparent 1px 7px),
    repeating-linear-gradient(-23deg, rgba(15,32,56,.014) 0 1px, transparent 1px 9px);
}

/* each word: faint, soft, a few px low until it is read */
.kn-w {
  display: inline-block; opacity: .15; filter: blur(2px); transform: translateY(4px);
  transition: opacity .3s ease, filter .3s ease, transform .3s ease;
  transition-delay: var(--d, 0ms);
}
.is-on .kn-w { opacity: 1; filter: blur(0); transform: none; }

/* highlighter: amber, lower 60% of the line, drawn left to right */
.kn-hl {
  font-weight: 700; border-radius: 5px; padding: 0 3px; margin: 0 -3px;
  background-image: linear-gradient(rgba(237,190,92,.4), rgba(237,190,92,.4));
  background-repeat: no-repeat; background-position: 0 100%; background-size: 0% 60%;
  transition: background-size .3s ease-out; transition-delay: var(--hd, 0ms);
  -webkit-box-decoration-break: clone; box-decoration-break: clone;
}
.is-on .kn-hl { background-size: 100% 60%; }

@keyframes bob { 0%, 100% { transform: translateY(0) } 50% { transform: translateY(6px) } }
.scroll-cue svg { animation: bob 1.8s ease-in-out infinite; }
.scroll-cue:hover { color: ${C.red}; }

/* note on the left; on the right the member card, wide, with the three skill tags in a row under it */
.counter-row { display: grid; gap: 32px; align-items: start; grid-template-columns: 1fr; }
.counter-row > * { min-width: 0; }
.cr-tags { margin: 0; padding: 0; list-style: none; display: grid; gap: 14px; grid-template-columns: 1fr; }
@media (min-width: 640px) { .cr-tags { grid-template-columns: repeat(3, 1fr); } }
@media (min-width: 1024px) { .counter-row { grid-template-columns: 45fr 55fr; gap: 40px; } }
@media (max-width: 1100px) { .polaroid { display: none !important; } }

@media (prefers-reduced-motion: reduce) {
  .kn-w, .kn-hl { transition: none !important; }
  .kn-w { opacity: 1; filter: none; transform: none; }
  .kn-hl { background-size: 100% 60%; }
  .scroll-cue svg { animation: none; }
}
`;
