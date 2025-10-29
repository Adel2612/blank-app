import { focusMap } from '../data/days.js';
import './FocusLegend.css';

export default function FocusLegend() {
  return (
    <section className="focus-legend">
      <h2>Система фокусов</h2>
      <div className="focus-legend__grid">
        {Object.values(focusMap).map((focus) => (
          <article key={focus.key} style={{ borderColor: focus.color }}>
            <header>
              <span className="focus-dot" style={{ backgroundColor: focus.color }} />
              <h3>{focus.label}</h3>
            </header>
            <p>{focus.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
