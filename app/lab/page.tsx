import type { Metadata } from 'next';
import Image from 'next/image';
import { EmailButton } from '@/components/Links';
import { LAB, SEO } from '@/content/site';

export const metadata: Metadata = {
  title: SEO.lab.title,
  description: SEO.lab.description,
  alternates: { canonical: '/lab' },
  openGraph: { title: SEO.lab.title, description: SEO.lab.description, url: '/lab' },
};

export default function LabPage() {
  return (
    <>
      <header className="lab-hero">
        <div className="wrap">
          <p className="eyebrow">{LAB.label}</p>
          <h1>{LAB.title}</h1>
          <p>{LAB.intro}</p>
        </div>
      </header>

      <section id="shelf" className="display" aria-labelledby="shelf-title" data-receipt="Lab: reading shelf" style={{ paddingTop: 'var(--s4)' }}>
        <div className="wrap">
          <header className="display__head">
            <p className="eyebrow">{LAB.shelf.label}</p>
            <h2 id="shelf-title" className="display__title">{LAB.shelf.title}</h2>
          </header>
          <ul className="shelf">
            {LAB.shelf.books.map((b, i) => (
              <li key={b.title} className="book" data-settle style={{ '--d': i % 4 } as React.CSSProperties}>
                <span className="book__spine" aria-hidden="true" />
                <div>
                  <h3>{b.title}</h3>
                  <p className="book__author">{b.author}</p>
                  {b.now ? <span className="book__now">{LAB.shelf.now}</span> : <p className="book__take">{b.insight}</p>}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="kitchen" className="display display--band" aria-labelledby="kitchen-title" data-receipt="Lab: kitchen">
        <div className="wrap">
          <header className="display__head">
            <p className="eyebrow">{LAB.kitchen.label}</p>
            <h2 id="kitchen-title" className="display__title">{LAB.kitchen.title}</h2>
          </header>
          <p className="kitchen-intro">{LAB.kitchen.text}</p>
          <ul className="kitchen">
            {LAB.kitchen.dishes.map((d) => (
              <li key={d.src}>
                <figure className="dish" style={{ margin: 0 }}>
                  <Image src={d.src} alt={d.alt} width={d.w} height={d.h} sizes="(max-width: 600px) 92vw, 380px" />
                  <figcaption>{d.caption}</figcaption>
                </figure>
              </li>
            ))}
          </ul>
          <div className="talk">
            <p>{LAB.talk}</p>
            <EmailButton />
          </div>
        </div>
      </section>
    </>
  );
}
