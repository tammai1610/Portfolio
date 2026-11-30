import { Riso } from '@/components/art/Riso';
import { ArrowLink } from '@/components/Links';
import { ABOUT } from '@/content/site';
import { Charms } from './Charms';

export function About() {
  const art = Object.fromEntries(ABOUT.charms.map((c) => [c.id, <Riso key={c.id} name={c.art} />]));
  return (
    <section id="about" className="display" aria-labelledby="about-title" data-receipt="Keychain rack">
      <div className="wrap">
        <header className="display__head">
          <p className="eyebrow">{ABOUT.label}</p>
          <h2 id="about-title" className="display__title">{ABOUT.title}</h2>
          <p className="display__intro">{ABOUT.intro}</p>
        </header>
        <div className="rack">
          <Riso name="rack" className="rack__bar" preserveAspectRatio="none" />
          <Charms charms={ABOUT.charms} art={art} hint={ABOUT.hint}>
            <div className="owner">
              <div className="owner__card">
                <p className="eyebrow">{ABOUT.card.label}</p>
                <strong>{ABOUT.card.school}</strong>
                <span>{ABOUT.card.degree}</span>
                <span className="muted">
                  {ABOUT.card.date} · {ABOUT.card.gpa}
                </span>
              </div>
              <dl className="skills">
                {ABOUT.skills.map((s) => (
                  <div key={s.title}>
                    <dt>{s.title}</dt>
                    <dd>{s.body}</dd>
                  </div>
                ))}
              </dl>
              <ArrowLink href={ABOUT.lab.href}>{ABOUT.lab.label}</ArrowLink>
            </div>
          </Charms>
          <noscript>
            <ul style={{ marginTop: 'var(--s4)', display: 'grid', gap: 'var(--s2)', paddingLeft: '1.2em' }}>
              {ABOUT.charms.map((c) => (
                <li key={c.id}>
                  <strong>{c.label}:</strong> {c.note}
                </li>
              ))}
            </ul>
          </noscript>
        </div>
      </div>
    </section>
  );
}
