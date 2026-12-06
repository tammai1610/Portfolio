import React, { useRef } from 'react';
import { C } from '../theme';
import { ABOUT as A } from '../data';
import { FilmSection } from './Darkroom';
import { Nightstand, BOOKS_CSS } from './Books';
import { ArrowLink } from './ui';
import { useLinger } from '../track';

/* 04 · About: the darkroom on the home page ("Life, on film."), then a short shelf of books that open into my note. */
export const About = () => {
  const ref = useRef(null);
  useLinger(ref, 'linger-about', 'About me');

  return (
    <div ref={ref}>
      <FilmSection label={A.label} title={A.title}>
        <div style={{ marginTop: 'clamp(72px, 9vw, 110px)' }}>
          <Nightstand title={A.books} hint={A.bookHint} />
        </div>

        <div className="about-links" style={{ marginTop: 56, display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'center', gap: '8px 40px', textAlign: 'center' }}>
          <ArrowLink href="#/darkroom" gap={18} style={{ fontSize: 12, color: C.paper }}>{A.darkroom.label}</ArrowLink>
          <ArrowLink href="#/lab" gap={18} style={{ fontSize: 12, color: C.paper }}>{A.lab.label}</ArrowLink>
        </div>
      </FilmSection>
    </div>
  );
};

export const ABOUT_CSS = BOOKS_CSS;
