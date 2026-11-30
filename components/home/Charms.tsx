'use client';

import Image from 'next/image';
import { animate, useReducedMotion } from 'motion/react';
import { useRef, useState } from 'react';
import { addItem } from '@/lib/receipt';
import type { Charm } from '@/content/site';
import { ArrowLink, Copy } from '@/components/Links';

/**
 * Five charms on the rack. A tap swings the charm on a spring (it flies up, then
 * settles), and shows its note. The drawings come from the server as children.
 */
export function Charms({
  charms,
  art,
  hint,
  children,
}: {
  charms: Charm[];
  art: Record<string, React.ReactNode>;
  hint: string;
  children: React.ReactNode;
}) {
  const [active, setActive] = useState(0);
  const swings = useRef<(HTMLSpanElement | null)[]>([]);
  const reduce = useReducedMotion();
  const c = charms[active];

  const pick = (i: number) => {
    setActive(i);
    addItem(`Charm: ${charms[i].label}`);
    const el = swings.current[i];
    if (!el || reduce) return;
    // A flick of the finger: start with speed and let the spring bring it home.
    const dir = i % 2 ? -1 : 1;
    animate(el, { rotate: 0 }, { type: 'spring', velocity: 900 * dir, stiffness: 140, damping: 7, mass: 0.9 });
  };

  return (
    <>
      <ul className="charms">
        {charms.map((ch, i) => (
          <li key={ch.id} className="charm">
            <button type="button" className="charm__btn" aria-pressed={i === active} aria-controls="charm-note" onClick={() => pick(i)}>
              <span className="charm__swing" ref={(el) => { swings.current[i] = el; }}>
                {art[ch.id]}
              </span>
              <span className="charm__label">{ch.label}</span>
            </button>
          </li>
        ))}
      </ul>
      <p className="note" style={{ textAlign: 'center', marginTop: 'var(--s1)' }}>{hint}</p>

      <div className="about__grid">
        <div id="charm-note" className="paper-note" aria-live="polite">
          <h3>{c.label}</h3>
          <p>
            <Copy text={c.note} />
          </p>
          {c.photo && (
            <Image className="paper-note__photo" src={c.photo.src} alt={c.photo.alt} width={900} height={1125} sizes="260px" />
          )}
          {c.link && <ArrowLink href={c.link.href}>{c.link.label}</ArrowLink>}
        </div>
        {children}
      </div>
    </>
  );
}
