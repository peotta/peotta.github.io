import { useEffect } from 'react';
import GuideLayout from '../guias/shared/GuideLayout.jsx';
import { GuideSection } from '../guias/shared/ui.jsx';
import { CERTIFICACOES } from './certificacoes.js';
import { CISCO, PARTES } from './cisco.js';
import { secoesDaCertificacao } from './conteudo.js';
import { Cronograma, Dominios, FichaExame, Praticas, dadosDaSemana } from './CiscoSecoes.jsx';

// Modelo dos planos de estudo de certificação: cabeçalho com resumo do exame e as seções do plano.
// O texto das seções vem pronto de conteudo/<chave>.html; os blocos <pre> viram terminal
// pelo script compartilhado /assets/js/terminal.js.
// Os planos Cisco seguem as 7 partes de cisco.js; os demais usam os grupos de certificacoes.js.

const Secao = ({ s, kicker }) => (
  <GuideSection id={s.id} title={<span dangerouslySetInnerHTML={{ __html: s.titulo }} />} kicker={kicker}>
    {s.html && <div className="cert-conteudo" dangerouslySetInnerHTML={{ __html: s.html }} />}
  </GuideSection>
);

// Monta sumário e corpo dos planos Cisco a partir das partes.
function planoCisco(meta, cisco, secoes) {
  const porId = Object.fromEntries(secoes.map((s) => [s.id, s]));
  const semanasHtml = secoes.filter((s) => s.id.startsWith('semana-'));
  const semanas = semanasHtml.map(dadosDaSemana);
  const fase = (n) => cisco.fases.find((f) => f.semanas.includes(n))?.nome;
  const rotulo = (id) => meta.rotulos[id] || porId[id]?.rotulo;

  const toc = [];
  const corpo = [];
  cisco.partes.forEach((ids, i) => {
    const kicker = `Parte ${i + 1} · ${PARTES[i]}`;
    const itens = [];
    for (const id of ids) {
      if (id === '@ficha') {
        itens.push({ id: 'ficha-do-exame', label: 'Ficha do exame' });
        corpo.push(<FichaExame key={id} cisco={cisco} kicker={kicker} />);
      } else if (id === '@dominios') {
        const s = porId[cisco.secaoDominios];
        itens.push({ id: s.id, label: 'Domínios do exame' });
        corpo.push(<Dominios key={id} cisco={cisco} secao={s} semanas={semanas} kicker={kicker} />);
      } else if (id === '@semanas') {
        semanasHtml.forEach((s, j) => {
          itens.push({ id: s.id, label: `Semana ${semanas[j].numero}` });
          corpo.push(<Secao key={s.id} s={s} kicker={`Parte 4 · Fase: ${fase(semanas[j].numero)}`} />);
        });
      } else if (id === '@praticas') {
        itens.push({ id: 'praticas', label: 'Práticas da semana' });
        corpo.push(<Praticas key={id} semanas={semanas} kicker={kicker} />);
      } else if (id === '@cronograma') {
        const cid = cisco.secaoCronograma;
        itens.push({ id: cid, label: 'Cronograma resumido' });
        corpo.push(
          <Cronograma
            key={id}
            id={cid}
            titulo={porId[cid]?.rotulo || 'Cronograma resumido'}
            semanas={semanas}
            fases={cisco.fases}
            kicker={kicker}
          />,
        );
      } else {
        itens.push({ id, label: rotulo(id) });
        corpo.push(<Secao key={id} s={porId[id]} kicker={kicker} />);
      }
    }
    toc.push({ id: itens[0].id, label: `${i + 1}. ${PARTES[i]}`, secoes: itens });
  });
  return { toc, corpo };
}

function planoSimples(meta, secoes) {
  const porId = Object.fromEntries(secoes.map((s) => [s.id, s]));
  const toc = meta.grupos.map((g) => {
    const itens = g.ids.map((id) => ({ id, label: meta.rotulos[id] || porId[id].rotulo }));
    return { id: g.id || itens[0].id, label: g.label, secoes: itens };
  });
  return { toc, corpo: secoes.map((s) => <Secao key={s.id} s={s} />) };
}

export default function CertPage({ cert }) {
  const meta = CERTIFICACOES[cert];
  const secoes = secoesDaCertificacao(cert);
  const { toc, corpo } = CISCO[cert] ? planoCisco(meta, CISCO[cert], secoes) : planoSimples(meta, secoes);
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
            <a className="button button-primary" href={`#${toc[0].secoes[0].id}`}>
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
      {corpo}
      <p className="callout cert-aviso">
        Material de estudo independente, sem vínculo, patrocínio ou aprovação da {CISCO[cert] ? 'Cisco' : 'Fortinet'}.{' '}
        {CISCO[cert] ? 'Cisco, CCNA e CCST são marcas da Cisco Systems, Inc.' : 'Fortinet e NSE são marcas da Fortinet, Inc.'}
      </p>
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
