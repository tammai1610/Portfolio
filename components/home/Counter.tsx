import { Riso } from '@/components/art/Riso';
import { EmailButton } from '@/components/Links';
import { COUNTER } from '@/content/site';
import { Receipt } from './Receipt';

export function Counter() {
  return (
    <section id="say-hi" className="display" aria-labelledby="counter-title">
      <div className="wrap counter__grid">
        <div className="counter__text">
          <header className="display__head" style={{ marginBottom: 0 }}>
            <p className="eyebrow">{COUNTER.label}</p>
            <h2 id="counter-title" className="display__title">{COUNTER.title}</h2>
          </header>
          <p>{COUNTER.body}</p>
          <div>
            <EmailButton subject="Hello from your portfolio" />
          </div>
          <div className="counter__register" data-settle>
            <Riso name="register" label="Drawing of a red cash register with a sign that says thank you" />
          </div>
        </div>
        <Receipt />
      </div>
    </section>
  );
}
