import type { Metadata } from 'next';
import Image from 'next/image';
import { Riso } from '@/components/art/Riso';
import { ArrowLink, Copy, EmailButton } from '@/components/Links';
import { FEATURED, QUIESCENT, SEO } from '@/content/site';

export const metadata: Metadata = {
  title: SEO.quiescent.title,
  description: SEO.quiescent.description,
  alternates: { canonical: '/quiescent' },
  openGraph: { title: SEO.quiescent.title, description: SEO.quiescent.description, url: '/quiescent', type: 'article' },
};

type Section = (typeof QUIESCENT.sections)[number] & { bullets?: string[]; chips?: string[]; body?: string };

export default function QuiescentPage() {
  return (
    <article data-receipt="Quiescent case study">
      <header className="case-hero">
        <div className="wrap case-hero__grid">
          <div>
            <a className="link" href="/">
              <span className="link__arrow" aria-hidden="true">←</span>
              {QUIESCENT.back}
            </a>
            <p className="eyebrow" style={{ marginTop: 'var(--s3)' }}>{QUIESCENT.label}</p>
            <h1>{QUIESCENT.name}</h1>
            <p className="case-hero__tagline">{QUIESCENT.tagline}</p>
            <p className="case-hero__meta">{QUIESCENT.meta}</p>
            <p className="case-hero__summary">{QUIESCENT.summary}</p>
          </div>
          <div className="featured__arch">
            <Riso name="arch" />
            <Image className="featured__mark" src="/img/quiescent-mark.png" alt={FEATURED.markAlt} width={400} height={406} sizes="160px" priority />
          </div>
        </div>
      </header>

      <div className="wrap case-body">
        {(QUIESCENT.sections as Section[]).map((s) => (
          <section key={s.id} id={s.id} className="case-section" aria-labelledby={`${s.id}-h`} data-settle>
            <h2 id={`${s.id}-h`}>{s.title}</h2>
            <div className="case-section__body">
              <p className="case-section__head"><Copy text={s.head} /></p>
              {s.body && <p><Copy text={s.body} /></p>}
              {s.chips && (
                <ul className="chips">
                  {s.chips.map((c) => <li key={c}>{c}</li>)}
                </ul>
              )}
              {s.bullets && (
                <ul>
                  {s.bullets.map((b) => <li key={b}>{b}</li>)}
                </ul>
              )}
            </div>
          </section>
        ))}

        <section className="case-section" aria-labelledby="images-h">
          <h2 id="images-h">{QUIESCENT.imagesTitle}</h2>
          <ul className="shots">
            {QUIESCENT.images.map((im) => (
              <li key={im.id} className="shot">
                <div className="shot__frame"><Copy text={im.caption} /></div>
              </li>
            ))}
          </ul>
        </section>

        <section className="case-section" aria-labelledby="links-h">
          <h2 id="links-h">{QUIESCENT.linksTitle}</h2>
          <ul className="links-list">
            {QUIESCENT.links.map((l) => (
              <li key={l.href}><ArrowLink href={l.href}>{l.label}</ArrowLink></li>
            ))}
          </ul>
        </section>

        <div className="talk" style={{ marginTop: 0 }}>
          <p>{QUIESCENT.talk}</p>
          <EmailButton subject="About Quiescent" />
        </div>
      </div>
    </article>
  );
}
