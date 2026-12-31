import { RAVENS } from '../data.js';

// Apresentacao do grupo, no mesmo quadro do podcast e do Engenharias IV. Publicacoes, premios e registros ficam em "Sobre" (Sections.jsx).
export default function Ravens({ t }) {
  const r = t.ravens;

  return (
    <section id="ravens" className="section" aria-labelledby="ravens-title">
      <div className="container podcast-grid">
        <div className="podcast-copy">
          <h2 id="ravens-title">{r.title}</h2>
          <p className="ravens-name">{r.name}</p>
          <p className="lead">{r.text}</p>
          <h3 className="ravens-lines-title">{r.linesTitle}</h3>
          <ul className="check-list ravens-lines">
            {r.lines.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
          <div className="hero-actions">
            <a className="button button-primary" href={RAVENS.page}>
              {r.open}
            </a>
            <a className="button button-ghost" href={RAVENS.repo} target="_blank" rel="noreferrer">
              {r.repo} <span aria-hidden="true">↗</span>
              <span className="sr-only"> ({t.catalog.external})</span>
            </a>
          </div>
        </div>
        <a className="podcast-cover" href={RAVENS.page}>
          <img src={RAVENS.logo} alt={r.logoAlt} width="800" height="800" loading="lazy" />
        </a>
      </div>
    </section>
  );
}
