import { Riso } from '@/components/art/Riso';
import { EmailButton } from '@/components/Links';
import { HERO } from '@/content/site';

export function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="wrap hero__grid">
        <div className="hero__text">
          <p className="hero__line">{HERO.line}</p>
          <h1 id="hero-title" className="hero__title">
            {HERO.name}
            <span className="hero__role">{HERO.role}</span>
          </h1>
          <p className="hero__one">{HERO.oneLiner}</p>
          <p className="hero__proof">{HERO.proof}</p>
          <div className="hero__actions">
            <EmailButton />
            <a className="link" href="#work">
              {HERO.secondary}
              <span className="link__arrow" aria-hidden="true">↓</span>
            </a>
          </div>
          <p className="hero__open">{HERO.open}</p>
        </div>
        <div className="hero__art">
          <Riso name="storefront" id="hero" animate label={`${HERO.art} The sign reads Tam's Souvenir Shop.`} photo={{ src: '/img/hero-tam.webp', alt: HERO.photoAlt }} />
        </div>
      </div>
    </section>
  );
}
