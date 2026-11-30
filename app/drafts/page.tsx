import type { Metadata } from 'next';
import { Riso } from '@/components/art/Riso';
import { drawings } from '@/components/art/drawings';

// Review sheet for the draft drawings. Not linked, not indexed. Delete before launch.
export const metadata: Metadata = { title: 'Drawing drafts', robots: { index: false, follow: false } };

export default function Drafts() {
  return (
    <div className="wrap display">
      <header className="display__head">
        <p className="eyebrow">For Tam only</p>
        <h1 className="display__title">Drawing drafts</h1>
        <p className="display__intro">Riso style from the brief. Each one is a draft for you to redraw by hand.</p>
      </header>
      <ul className="drafts">
        {(Object.keys(drawings) as (keyof typeof drawings)[]).map((k) => (
          <li key={k}>
            <Riso name={k} id={`d-${k}`} photo={k === 'storefront' ? { src: '/img/hero-tam.webp', alt: 'Tam' } : undefined} />
            <p className="eyebrow">{k}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
