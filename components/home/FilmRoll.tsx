import Image from 'next/image';
import { Riso } from '@/components/art/Riso';
import { ArrowLink } from '@/components/Links';
import { FILM, LETTERS } from '@/content/site';

export function FilmRoll() {
  return (
    <section id="experience" className="display" aria-labelledby="film-title">
      <div className="wrap">
        <header className="display__head">
          <p className="eyebrow">{FILM.label}</p>
          <h2 id="film-title" className="display__title">{FILM.title}</h2>
          <p className="display__intro">{FILM.intro}</p>
        </header>

        <div className="film">
          <div className="film__canister" data-settle>
            <Riso name="canister" />
          </div>
          <ol className="film__strip" aria-label="Experience, newest first">
            {FILM.frames.map((f, i) => (
              <li key={f.id} className="frame" data-settle style={{ '--d': i } as React.CSSProperties} data-receipt={`Film: ${f.place}`}>
                <div className="frame__photo">
                  <Image src={f.photo} alt={f.photoAlt} fill sizes="(max-width: 620px) 90vw, (max-width: 1100px) 45vw, 260px" />
                </div>
                <div>
                  <h3 className="frame__place">{f.place}</h3>
                  <p className="frame__meta">
                    {f.role}
                    <br />
                    {f.dates}
                  </p>
                </div>
                <p className="frame__outcome">{f.outcome}</p>
                <details data-receipt-open={`Opened: ${f.place}`}>
                  <summary>
                    {FILM.openLabel}
                    <span className="plus" aria-hidden="true">+</span>
                  </summary>
                  <div className="frame__more">
                    <ul>
                      {f.did.map((d) => <li key={d}>{d}</li>)}
                    </ul>
                    <div>
                      <h4>{FILM.lessonLabel}</h4>
                      <p>{f.lesson}</p>
                    </div>
                    {f.docs?.map((d) => <ArrowLink key={d.href} href={d.href}>{d.label}</ArrowLink>)}
                  </div>
                </details>
              </li>
            ))}
          </ol>
        </div>

        <div className="letters" data-receipt="Letters">
          <header className="display__head">
            <p className="eyebrow">{LETTERS.label}</p>
            <h3 className="display__title" style={{ fontSize: 'clamp(1.75rem, 4vw, 2.5rem)' }}>{LETTERS.title}</h3>
          </header>
          <div className="letters__grid">
            {LETTERS.letters.map((l) => (
              <figure key={l.name} className="letter" data-settle style={{ margin: 0 }}>
                <p className="eyebrow">{l.company}</p>
                <blockquote>“{l.quote}”</blockquote>
                <figcaption>
                  <p className="letter__by">{l.name}</p>
                  <p className="letter__title">{l.title}</p>
                </figcaption>
                <ArrowLink href={l.pdf} receipt={`Read the ${l.company} letter`}>{LETTERS.readLetter}</ArrowLink>
              </figure>
            ))}
          </div>
          <p className="eyebrow" style={{ marginTop: 'var(--s5)' }}>{LETTERS.teamLabel}</p>
          <ul className="postcards">
            {LETTERS.postcards.map((p, i) => (
              <li key={p.name} className="postcard" data-settle style={{ '--d': i } as React.CSSProperties}>
                <p>“{p.quote}”</p>
                <cite>
                  {p.name}, <span className="muted">{p.role}</span>
                </cite>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
