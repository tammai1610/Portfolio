import { Riso } from '@/components/art/Riso';
import { ArrowLink } from '@/components/Links';
import { MAGNETS } from '@/content/site';

export function Magnets() {
  return (
    <section id="projects" className="display display--band" aria-labelledby="magnets-title" data-receipt="Fridge door projects">
      <div className="wrap">
        <header className="display__head">
          <p className="eyebrow">{MAGNETS.label}</p>
          <h2 id="magnets-title" className="display__title">{MAGNETS.title}</h2>
          <p className="display__intro">{MAGNETS.intro}</p>
        </header>
        <div className="fridge">
          <ul className="magnets">
            {MAGNETS.projects.map((p, i) => (
              <li key={p.id} className="magnet" data-settle style={{ '--d': i } as React.CSSProperties}>
                <details data-receipt-open={`Opened: ${p.name}`}>
                  <summary>
                    <span className="magnet__art">
                      <Riso name={p.art} label={p.artLabel} />
                    </span>
                    <h3 className="magnet__name">{p.name}</h3>
                    <span>{p.result}</span>
                    <span className="magnet__more-label">
                      Details
                      <span className="plus" aria-hidden="true">+</span>
                    </span>
                  </summary>
                  <div className="magnet__more">
                    <dl>
                      {p.problem ? (<><dt>{MAGNETS.problemLabel}</dt><dd>{p.problem}</dd></>) : null}
                      {p.contribution ? (<><dt>{MAGNETS.contributionLabel}</dt><dd>{p.contribution}</dd></>) : null}
                      <dt>{MAGNETS.toolsLabel}</dt>
                      <dd>{p.tools}</dd>
                      <dt>When</dt>
                      <dd>{p.dates}</dd>
                    </dl>
                    {p.links.map((l) => <ArrowLink key={l.href} href={l.href}>{l.label}</ArrowLink>)}
                  </div>
                </details>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
