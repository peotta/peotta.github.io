// Dados estruturados (schema.org, JSON-LD) inseridos no <head> pelo build (scripts/prerender.mjs).
// Tudo sai de data.js, i18n.js e publicacoes.js: nada a manter aqui quando entra uma publicação nova.
import { profiles } from './data.js';
import { strings } from './i18n.js';
import { publications } from './publicacoes.js';

const SITE = 'https://peotta.github.io';
const PESSOA = `${SITE}/#laerte-peotta`;
const PAGINA = `${SITE}/publicacoes.html`;
const UNB = { '@type': 'CollegeOrUniversity', name: 'Universidade de Brasília', alternateName: 'UnB', url: 'https://www.unb.br/' };

const pessoa = {
  '@type': 'Person',
  '@id': PESSOA,
  name: 'Laerte Peotta de Melo',
  alternateName: ['Laerte Peotta', 'L. Peotta de Melo', 'L. P. de Melo'],
  honorificPrefix: 'Prof. Dr.',
  jobTitle: 'Professor',
  description: strings.pt.hero.subtitle,
  url: `${SITE}/`,
  image: `${SITE}/assets/img/foto-perfil-og.jpg`,
  affiliation: UNB,
  knowsAbout: strings.pt.work.tags,
  identifier: {
    '@type': 'PropertyValue',
    propertyID: 'ORCID',
    value: profiles.find((p) => p.id === 'orcid').value,
    url: profiles.find((p) => p.id === 'orcid').href,
  },
  sameAs: profiles.filter((p) => p.href.startsWith('https://')).map((p) => p.href),
};

const autor = (nome) => (/Peotta/.test(nome) ? { '@type': 'Person', '@id': PESSOA, name: nome } : { '@type': 'Person', name: nome });
const TIPO = { journal: 'ScholarlyArticle', conference: 'ScholarlyArticle', chapter: 'Chapter', book: 'Book' };

function trabalho(p) {
  const obra = {
    '@type': TIPO[p.type],
    '@id': `${PAGINA}#${p.id}`,
    name: p.title,
    datePublished: String(p.year),
    url: p.doi ? `https://doi.org/${p.doi}` : `${PAGINA}#${p.id}`,
  };
  if (p.authors.length > 0) obra[p.organizers ? 'editor' : 'author'] = p.authors.map(autor);
  if (p.doi) {
    obra.identifier = { '@type': 'PropertyValue', propertyID: 'DOI', value: p.doi };
    obra.sameAs = `https://doi.org/${p.doi}`;
  }
  if (p.pdf) obra.encoding = { '@type': 'MediaObject', encodingFormat: 'application/pdf', contentUrl: SITE + p.pdf };
  if (p.type === 'book') {
    obra.publisher = { '@type': 'Organization', name: p.venue };
    if (p.isbn) obra.isbn = p.isbn;
  } else {
    obra.isPartOf = { '@type': { journal: 'Periodical', conference: 'CreativeWork', chapter: 'Book' }[p.type], name: p.venue };
    if (p.type === 'chapter' && p.isbn) obra.isPartOf.isbn = p.isbn;
    if (p.editors) obra.isPartOf.editor = p.editors.map((name) => ({ '@type': 'Person', name }));
    if (p.publisher) obra.publisher = { '@type': 'Organization', name: p.publisher };
  }
  return obra;
}

const PAGINAS = {
  'index.html': () => [
    { '@type': 'WebSite', '@id': `${SITE}/#site`, url: `${SITE}/`, name: 'Prof. Dr. Laerte Peotta de Melo', inLanguage: 'pt-BR', publisher: { '@id': PESSOA } },
    pessoa,
  ],
  'publicacoes.html': () => [
    {
      '@type': 'CollectionPage',
      '@id': PAGINA,
      url: PAGINA,
      name: 'Publicações de Laerte Peotta de Melo',
      inLanguage: 'pt-BR',
      about: { '@id': PESSOA },
      mainEntity: {
        '@type': 'ItemList',
        numberOfItems: publications.length,
        itemListElement: [...publications].sort((a, b) => b.year - a.year).map((p, i) => ({ '@type': 'ListItem', position: i + 1, item: trabalho(p) })),
      },
    },
    pessoa,
  ],
};

export function dadosEstruturados(pagina) {
  const grafo = PAGINAS[pagina]?.();
  return grafo ? JSON.stringify({ '@context': 'https://schema.org', '@graph': grafo }).replace(/</g, '\\u003c') : null;
}
