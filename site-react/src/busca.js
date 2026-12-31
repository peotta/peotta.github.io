// Busca do site: catalogo, simuladores, CryptoNet, RAVENS, podcast, publicacoes e entrevistas.
import { RAVENS, SPOTIFY_URL, resources, searchable, tagLabel } from './data.js';
import { interviews } from './entrevistas.js';
import { pubGroup, publications } from './publicacoes.js';
import { CRYPTONET } from './components/Featured.jsx';

export const normalize = (s) =>
  s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');

const matcher = (query) => {
  const terms = normalize(query.trim()).split(/\s+/).filter(Boolean);
  return (parts) => {
    const hay = normalize(parts.filter(Boolean).join(' '));
    return terms.every((term) => hay.includes(term));
  };
};

export function searchIn(list, query, lang) {
  const match = matcher(query);
  return list.filter((r) => match([r.title[lang], r.text[lang], r.meta?.[lang], r.code, ...(r.tags ?? []).map((tag) => tagLabel(tag, lang))]));
}

const toResult = (t, lang) => (r) => ({
  id: r.id,
  label: r.title[lang],
  sub: r.categories.map((c) => t.catalog.categories[c]).join(' / '),
  href: r.href,
  external: r.external,
});

// Publicacao sem PDF nem link abre a lista de producao no tipo correspondente.
const PUB_HASH = { journal: '#periodicos', conference: '#congressos', book: '#livros' };

function sections(query, t) {
  const match = matcher(query);
  const cryptonet = t.featured.ready.map((name, i) => ({
    id: `cn-${CRYPTONET.labs[i]}`,
    label: name,
    sub: 'CryptoNet Lab',
    href: `${CRYPTONET.url}lab/${CRYPTONET.labs[i]}`,
    external: true,
    hay: [name, 'CryptoNet'],
  }));
  const pubs = publications.map((p) => {
    const link = p.pdf ?? (p.doi ? `https://doi.org/${p.doi}` : p.link ?? p.amazon);
    return {
      id: `pub-${p.id}`,
      label: p.title,
      sub: `${t.pubs.typeLabel[p.type]}, ${p.year}`,
      href: link ?? PUB_HASH[pubGroup(p)],
      external: Boolean(link),
      hay: [p.title, p.venue, p.publisher, String(p.year), ...p.authors],
    };
  });
  const media = interviews.map((i) => ({
    id: `mid-${i.id}`,
    label: i.title,
    sub: `${t.media.kindLabel[i.kind]}: ${i.outlet}, ${i.year}`,
    href: i.kind === 'video' ? `https://www.youtube.com/watch?v=${i.youtube}` : i.url,
    external: true,
    hay: [i.title, i.outlet, String(i.year), ...i.topics.map((k) => t.media.topics[k])],
  }));
  return [
    { id: 'cryptonet', label: 'CryptoNet Lab', sub: t.featured.subtitle, href: CRYPTONET.url, external: true, hay: ['CryptoNet Lab', t.featured.subtitle] },
    ...cryptonet,
    { id: 'ravens', label: t.ravens.title, sub: t.ravens.name, href: RAVENS.page, hay: [t.ravens.title, t.ravens.name, t.ravens.text, ...t.ravens.lines] },
    { id: 'podcast', label: t.podcast.title, sub: t.podcast.text, href: SPOTIFY_URL, external: true, hay: [t.podcast.title, t.podcast.text] },
    ...pubs,
    ...media,
  ].filter((r) => match(r.hay));
}

// Primeiro os resultados com o termo no inicio de uma palavra do titulo.
function byTitle(list, query) {
  const terms = normalize(query.trim()).split(/\s+/);
  const inTitle = (r) => {
    const words = normalize(r.label).split(/[^a-z0-9.]+/);
    return terms.every((term) => words.some((w) => w.startsWith(term)));
  };
  return [...list].sort((a, b) => inTitle(b) - inTitle(a));
}

// Paleta de comandos: sem texto, lista catalogo e simuladores; com texto, busca em tudo.
export function searchSite(query, t, lang) {
  const found = searchIn(searchable, query, lang).map(toResult(t, lang));
  return query.trim() ? byTitle([...found, ...sections(query, t)], query) : found;
}

// Resultados que nao aparecem como card no catalogo.
export function searchElsewhere(query, t, lang) {
  if (!query.trim()) return [];
  const others = searchable.filter((r) => !resources.includes(r));
  return byTitle([...searchIn(others, query, lang).map(toResult(t, lang)), ...sections(query, t)], query);
}
