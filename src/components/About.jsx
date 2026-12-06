import React, { useRef } from 'react';
import { C, F } from '../theme';
import { ABOUT as A } from '../data';
import { KeepsakeRoll } from './Prototypes';
import { SectionLabel, BigTitle, Reveal, ArrowLink, Scallop } from './ui';
import { useLinger } from '../track';

/* 04 · About: photo keychains on an oak rack above one roll of film. Push a keychain and the roll slides to that part of me. */
export const About = () => {
  const ref = useRef(null);
  useLinger(ref, 'linger-about', 'About me');

  return (
    <section id="about" ref={ref} style={{ position: 'relative', padding: '96px 24px 88px', color: C.ink }}>
      <Scallop color={C.gold} />
      <div style={{ maxWidth: 1240, margin: '0 auto' }}>
        <Reveal>
          <SectionLabel n="04">{A.label}</SectionLabel>
          <BigTitle>{A.title}</BigTitle>
          <p style={{ margin: '14px 0 0', fontFamily: F.body, fontStyle: 'italic', fontSize: 'clamp(17px, 2vw, 20px)', color: C.inkSoft }}>{A.line}</p>
        </Reveal>

        <KeepsakeRoll />

        <div style={{ marginTop: 48, display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'center', gap: '8px 40px', textAlign: 'center' }}>
          <ArrowLink href="#/lab" gap={18} style={{ fontSize: 12 }}>{A.lab.label}</ArrowLink>
          <ArrowLink href="#/darkroom" gap={18} style={{ fontSize: 12 }}>{A.darkroom.label}</ArrowLink>
        </div>
      </div>
    </section>
  );
};
