import GuideLayout from '../guias/shared/GuideLayout.jsx';
import { GuideSection } from '../guias/shared/ui.jsx';
import { Awards, PubItem, Registrations } from '../components/Publications.jsx';
import { awards, pubGroup, publications, registrations } from '../publicacoes.js';
import { profiles } from '../data.js';
import { strings } from '../i18n.js';

// Lista completa em uma página própria, com todo o texto no HTML, para busca e indexadores.
// Os dados são os mesmos do popup da página inicial (src/publicacoes.js); não repetir nada aqui.
const t = strings.pt;

const GRUPOS = [
  { id: 'periodicos', tipo: 'journal', titulo: 'Artigos em periódicos' },
  { id: 'congressos', tipo: 'conference', titulo: 'Trabalhos em congressos' },
  { id: 'livros', tipo: 'book', titulo: 'Livros e capítulos' },
].map((g) => ({ ...g, itens: publications.filter((p) => pubGroup(p) === g.tipo) }));

const anos = publications.map((p) => p.year);

const TOC = [
  {
    id: 'topo',
    label: 'Publicações',
    secoes: [
      ...GRUPOS.map((g) => ({ id: g.id, label: `${g.titulo} (${g.itens.length})` })),
      { id: 'premios', label: `Prêmios (${awards.length})` },
      { id: 'registros', label: `Registros de software (${registrations.length})` },
      { id: 'perfis', label: 'Perfis acadêmicos' },
    ],
  },
];

const PERFIS = ['orcid', 'lattes', 'scholar', 'semantic', 'openalex', 'dblp', 'ieee', 'wos'].map((id) => profiles.find((p) => p.id === id));

function porAno(itens) {
  const grupos = new Map();
  itens.forEach((p) => grupos.set(p.year, [...(grupos.get(p.year) ?? []), p]));
  return [...grupos.entries()].sort((a, b) => b[0] - a[0]);
}

function Hero() {
  return (
    <section className="hero guide-hero" id="topo" aria-labelledby="publicacoes-title">
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="eyebrow">Produção científica</p>
          <h1 id="publicacoes-title">Publicações</h1>
          <p className="hero-text">
            Trabalhos do Prof. Dr. Laerte Peotta de Melo, da Universidade de Brasília (UnB), sobre cibersegurança, detecção de
            phishing, segurança de modelos de linguagem, forense digital e fraudes bancárias. Cada item traz o DOI ou o PDF, quando
            disponível, e a citação em BibTeX.
          </p>
        </div>
        <dl className="card hero-summary">
          <div>
            <dt>Total</dt>
            <dd>
              {publications.length} publicações, de {Math.min(...anos)} a {Math.max(...anos)}
            </dd>
          </div>
          {GRUPOS.map((g) => (
            <div key={g.id} className="pub-resumo">
              <dt>{t.pubs.types[g.tipo]}</dt>
              <dd>{g.itens.length}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

export default function PublicacoesApp() {
  return (
    <GuideLayout toc={TOC} brandSub="publicações" menuLabel="Seções da página" hero={<Hero />}>
      {GRUPOS.map((g) => (
        <GuideSection key={g.id} id={g.id} title={g.titulo}>
          {porAno(g.itens).map(([ano, itens]) => (
            <div className="pub-year" key={ano}>
              <p className="pub-year-label">{ano}</p>
              <ol className="pub-list">
                {itens.map((p) => (
                  <PubItem key={p.id} p={p} t={t} id={p.id} title="h3" />
                ))}
              </ol>
            </div>
          ))}
        </GuideSection>
      ))}
      <GuideSection id="premios" title="Prêmios">
        <Awards t={t} lang="pt" />
      </GuideSection>
      <GuideSection id="registros" title="Registros de software">
        <Registrations t={t} />
      </GuideSection>
      <GuideSection id="perfis" title="Perfis acadêmicos">
        <ul className="dash-list">
          {PERFIS.map((p) => (
            <li key={p.id}>
              <a className="inline-link" href={p.href} target="_blank" rel="noreferrer">
                {p.label}
              </a>
              : {t.contact.profiles[p.id]}
            </li>
          ))}
        </ul>
      </GuideSection>
    </GuideLayout>
  );
}
