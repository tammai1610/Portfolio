import Image from 'next/image';
import { Riso } from '@/components/art/Riso';
import { ArrowLink, Copy, EmailButton, TagLink } from '@/components/Links';
import { FEATURED } from '@/content/site';

export function Featured() {
  return (
    <section id="work" className="display featured" aria-labelledby="featured-title" data-receipt="Featured: Quiescent">
      <div className="wrap">
        <div className="featured__grid">
          <div className="featured__arch" data-settle>
            <Riso name="arch" />
            <Image className="featured__mark" src="/img/quiescent-mark.png" alt={FEATURED.markAlt} width={400} height={406} sizes="200px" />
            <span className="featured__status">{FEATURED.status}</span>
          </div>
          <div className="featured__body">
            <div>
              <p className="eyebrow">{FEATURED.label}</p>
              <h2 id="featured-title" className="featured__name">{FEATURED.name}</h2>
              <p className="featured__tagline">{FEATURED.tagline}</p>
            </div>
            <p className="featured__role">{FEATURED.role}</p>
            <dl className="facts">
              <div>
                <dt>{FEATURED.problemLabel}</dt>
                <dd>{FEATURED.problem}</dd>
              </div>
              <div>
                <dt>{FEATURED.didLabel}</dt>
                <dd>{FEATURED.did}</dd>
              </div>
              <div>
                <dt>{FEATURED.resultLabel}</dt>
                <dd><Copy text={FEATURED.result} /></dd>
              </div>
            </dl>
            <ul className="brass" aria-label="Skills used">
              {FEATURED.tags.map((t) => <li key={t}>{t}</li>)}
            </ul>
            <div className="row">
              <TagLink href="/quiescent">{FEATURED.more} →</TagLink>
              <ArrowLink href={FEATURED.prototype.href} receipt="Tried the Quiescent prototype">{FEATURED.prototype.label}</ArrowLink>
            </div>
          </div>
        </div>
        <div className="talk">
          <p>{FEATURED.talk}</p>
          <EmailButton subject="About Quiescent" />
        </div>
      </div>
    </section>
  );
}
