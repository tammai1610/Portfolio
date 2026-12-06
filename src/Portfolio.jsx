import React, { useEffect, useState } from 'react';
import { C, F, FONTS_URL } from './theme';
import { GLOBAL_CSS } from './components/ui';
import { KEEPSAKES_CSS } from './components/Keepsakes';
import { TopBar, Shopfront, ShopFooter, HERO_CSS } from './components/Shopfront';
import { Featured } from './components/Featured';
import { Experience } from './components/Experience';
import { Magnets } from './components/Magnets';
import { About, ABOUT_CSS } from './components/About';
import { SayHi } from './components/SayHi';
import { StoryPage, STORY_CSS } from './components/StoryPage';
import { Bookshelf } from './components/Bookshelf';
import { Darkroom, DARKROOM_CSS } from './components/Darkroom';
import { Prototypes, PROTO_CSS } from './components/Prototypes';
import { FloatingResume } from './components/FloatingResume';
import { MusicPlayer } from './components/MusicPlayer';

/* Tiny hash router: "#/story/quiescent", "#/lab" and "#/darkroom" are pages, any other "#id" is a spot on the home page */
const useHash = () => {
  const [hash, setHash] = useState(() => window.location.hash);
  useEffect(() => {
    const h = () => setHash(window.location.hash);
    window.addEventListener('hashchange', h);
    return () => window.removeEventListener('hashchange', h);
  }, []);
  return hash;
};

const Home = () => (
  <>
    <Shopfront />
    <main>
      <Featured />
      <Experience />
      <Magnets />
      <About />
      <SayHi />
    </main>
  </>
);

const Portfolio = () => {
  const hash = useHash();
  const route = hash.startsWith('#/') ? hash.slice(2).split('/') : null;
  const page = route?.[0];

  useEffect(() => {
    if (route) { window.scrollTo({ top: 0, behavior: 'instant' }); return; }
    if (hash.length > 1) {
      // coming back from a page: wait a frame so the home sections exist, then jump to the spot
      requestAnimationFrame(() => document.getElementById(decodeURIComponent(hash.slice(1)))?.scrollIntoView({ behavior: 'instant', block: 'start' }));
    }
  }, [page, route?.[1]]); // eslint-disable-line react-hooks/exhaustive-deps

  let body = <Home />;
  if (page === 'story') body = <main><StoryPage id={route[1]} /></main>;
  if (page === 'lab') body = <main><Bookshelf /></main>;
  if (page === 'darkroom') body = <main><Darkroom roll={route[1]} /></main>;
  if (page === 'proto') body = <main><Prototypes which={route[1]} /></main>;

  return (
    <div style={{ minHeight: '100vh', background: C.paper, color: C.ink, fontFamily: F.body, fontSize: 18, overflowX: 'clip' }}>
      <link rel="stylesheet" href={FONTS_URL} />
      <style>{GLOBAL_CSS + KEEPSAKES_CSS + HERO_CSS + DARKROOM_CSS + PROTO_CSS + ABOUT_CSS + STORY_CSS}</style>

      <TopBar />
      {body}
      <ShopFooter />
      <FloatingResume />
      <MusicPlayer />
    </div>
  );
};

export default Portfolio;
