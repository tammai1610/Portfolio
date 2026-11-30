import { FOOTER, SITE } from '@/content/site';
import { ArrowLink, EmailButton } from './Links';

export function Footer() {
  return (
    <footer className="foot">
      <div className="wrap foot__inner">
        <p className="note">{FOOTER.close}</p>
        <EmailButton />
        <ul className="foot__links">
          <li><ArrowLink href={SITE.linkedin}>LinkedIn</ArrowLink></li>
          <li><ArrowLink href={SITE.github}>GitHub</ArrowLink></li>
          <li><ArrowLink href={SITE.resume}>Resume</ArrowLink></li>
        </ul>
        <p className="foot__small">
          {SITE.name} · {SITE.email}
        </p>
      </div>
    </footer>
  );
}
