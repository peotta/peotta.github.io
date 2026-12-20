import { useRef, useState } from 'react';

// kicker: rótulo curto acima do título (ex.: "Tema 01"); actions: botões à direita do título.
export function GuideSection({ id, title, lead, kicker, actions, className = '', hidden, children }) {
  return (
    <section id={id} className={`guide-section ${className}`.trim()} aria-labelledby={`${id}-title`} hidden={hidden}>
      <div className={`section-head${actions ? ' section-head-actions' : ''}`}>
        {kicker && <p className="section-kicker">{kicker}</p>}
        <h2 id={`${id}-title`}>{title}</h2>
        {actions && <div className="section-actions">{actions}</div>}
        {lead && <p className="lead">{lead}</p>}
      </div>
      {children}
    </section>
  );
}

export function Card({ title, children, className = '' }) {
  return (
    <article className={`card ${className}`.trim()}>
      {title && <h3>{title}</h3>}
      {children}
    </article>
  );
}

export function DashList({ items }) {
  return (
    <ul className="dash-list">
      {items.map((item, i) => (
        <li key={i}>{item}</li>
      ))}
    </ul>
  );
}

export function Example({ label = 'Exemplo', children }) {
  return (
    <div className="example">
      <span className="example-label">{label}</span>
      {children}
    </div>
  );
}

export function Callout({ children }) {
  return <p className="callout">{children}</p>;
}

// Bloco monoespaçado com botão de copiar (usa o texto renderizado, sem marcação).
export function CodeBox({ children, label }) {
  const ref = useRef(null);
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(ref.current?.innerText.trim() || '');
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* clipboard indisponivel (http ou permissao negada): ignora */
    }
  };

  return (
    <div className="code-box">
      {label && <span className="code-label">{label}</span>}
      <div ref={ref} className="code-body">{children}</div>
      <button type="button" className="copy-btn" onClick={copy} aria-label={label ? `Copiar ${label}` : 'Copiar'}>
        <span aria-live="polite">{copied ? '✓ copiado' : 'copiar'}</span>
      </button>
    </div>
  );
}

export function Codes({ items }) {
  return (
    <span className="disc-codes">
      {items.map((c) => (
        <code key={c}>{c}</code>
      ))}
    </span>
  );
}

// Faixa que abre um bloco de conteúdo (etapa, disciplina, grupo de normas).
export function PhaseBanner({ id, codes, title, focus }) {
  return (
    <header id={id} className="phase-banner">
      <Codes items={codes} />
      <p className="phase-title">{title}</p>
      <p className="phase-foco">{focus}</p>
    </header>
  );
}

// Lista de links externos em formato de botões.
export function LinkList({ links }) {
  return (
    <ul className="doc-links">
      {links.map((l) => (
        <li key={l.href}>
          <a href={l.href} target="_blank" rel="noreferrer">
            {l.label} <span aria-hidden="true">↗</span>
          </a>
        </li>
      ))}
    </ul>
  );
}
