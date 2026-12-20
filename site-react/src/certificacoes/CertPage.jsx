import { useEffect } from 'react';
import GuideLayout from '../guias/shared/GuideLayout.jsx';
import { GuideSection } from '../guias/shared/ui.jsx';
import { CERTIFICACOES } from './certificacoes.js';
import { secoesDaCertificacao } from './conteudo.js';

// Modelo dos planos de estudo de certificação: cabeçalho com resumo do exame e as seções do plano.
// O texto das seções vem pronto de conteudo/<chave>.html; os blocos <pre> viram terminal
// pelo script compartilhado /assets/js/terminal.js.
export default function CertPage({ cert }) {
  const meta = CERTIFICACOES[cert];
  const secoes = secoesDaCertificacao(cert);
  const rotulo = (s) => meta.rotulos[s.id] || s.rotulo;
  const porId = Object.fromEntries(secoes.map((s) => [s.id, s]));

  const toc = meta.grupos.map((g) => {
    const itens = g.semanas
      ? secoes.filter((s) => s.id.startsWith('semana-')).map((s) => ({ id: s.id, label: s.rotulo.replace(/ - .*/, '') }))
      : g.ids.map((id) => ({ id, label: rotulo(porId[id]) }));
    return { id: g.id || itens[0].id, label: g.label, secoes: itens };
  });

  const outras = Object.entries(CERTIFICACOES).filter(([chave]) => chave !== cert);

  // Depois da hidratação, garante o terminal nos blocos de comando (o script é idempotente).
  useEffect(() => {
    window.ptTerminal?.();
  }, []);

  const hero = (
    <section className="hero guide-hero" id="topo" aria-labelledby="cert-title">
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="eyebrow">{meta.eyebrow}</p>
          <h1 id="cert-title">{meta.titulo}</h1>
          {meta.lead.map((p) => (
            <p key={p} className="hero-text">
              {p}
            </p>
          ))}
          {meta.tags.length > 0 && (
            <ul className="tag-cloud tag-cloud-sm cert-tags" aria-label="Características do plano">
              {meta.tags.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          )}
          <div className="hero-actions">
            <a className="button button-primary" href={`#${secoes[0].id}`}>
              Começar o plano <span aria-hidden="true">↓</span>
            </a>
            <a className="button button-ghost" href="/#conteudos">
              Outros materiais <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>

        <dl className="card hero-summary">
          {meta.stats.map((s) => (
            <div key={s.rotulo}>
              <dt>{s.rotulo}</dt>
              <dd>{s.valor}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );

  return (
    <GuideLayout toc={toc} brandSub={meta.brandSub} menuLabel="Seções do plano" hero={hero}>
      {secoes.map((s) => (
        <GuideSection key={s.id} id={s.id} title={<span dangerouslySetInnerHTML={{ __html: s.titulo }} />}>
          {s.html && <div className="cert-conteudo" dangerouslySetInnerHTML={{ __html: s.html }} />}
        </GuideSection>
      ))}
      <p className="callout cert-outras">
        Outros planos de certificação:{' '}
        {outras.map(([chave, c], i) => (
          <span key={chave}>
            {i > 0 && ' · '}
            <a href={`/${c.arquivo}`}>{c.nome}</a>
          </span>
        ))}
        .
      </p>
    </GuideLayout>
  );
}
