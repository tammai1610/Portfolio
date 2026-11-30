import type { Metadata } from 'next';
import { About } from '@/components/home/About';
import { Counter } from '@/components/home/Counter';
import { Featured } from '@/components/home/Featured';
import { FilmRoll } from '@/components/home/FilmRoll';
import { Hero } from '@/components/home/Hero';
import { Magnets } from '@/components/home/Magnets';
import { SEO } from '@/content/site';

export const metadata: Metadata = {
  title: SEO.home.title,
  description: SEO.home.description,
  alternates: { canonical: '/' },
  openGraph: { title: SEO.home.title, description: SEO.home.description, url: '/' },
};

export default function Home() {
  return (
    <>
      <Hero />
      <Featured />
      <FilmRoll />
      <Magnets />
      <About />
      <Counter />
    </>
  );
}
