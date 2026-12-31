import { useCallback, useEffect, useRef, useState } from 'react';
import { LANGS, strings } from './i18n.js';
import { readStorage, writeStorage, useActiveSection, useScrollProgress } from './hooks.js';
import Nav, { SPY_IDS } from './components/Nav.jsx';
import Hero from './components/Hero.jsx';
import Featured from './components/Featured.jsx';
import Catalog from './components/Catalog.jsx';
import CommandPalette from './components/CommandPalette.jsx';
import Ravens from './components/Ravens.jsx';
import Interviews from './components/Interviews.jsx';
import SimulNet from './components/SimulNet.jsx';
import { About, Contact, EngenhariasIv, Footer, Podcast } from './components/Sections.jsx';

// Ancoras do site classico redirecionadas para o catalogo ja filtrado.
const LEGACY_HASH = {
  labs: 'labs',
  cursos: 'courses',
  disciplinas: 'disciplines',
  certificacoes: 'courses',
};

const SECTION_IDS = SPY_IDS;

// Idioma salvo ou do navegador; a pagina inicial e pre-renderizada em portugues (ver main.jsx).
export function initialLang() {
  const saved = readStorage('site-lang', '');
  if (strings[saved]) return saved;
  const nav = (navigator.language || 'pt').slice(0, 2);
  return strings[nav] ? nav : 'pt';
}

export default function App({ idioma = 'pt' }) {
  const [lang, setLang] = useState(idioma);
  const [filter, setFilter] = useState('disciplines');
  const [query, setQuery] = useState('');
  const [paletteOpen, setPaletteOpen] = useState(false);
  const t = strings[lang];
  const active = useActiveSection(SECTION_IDS);
  const progress = useScrollProgress();

  useEffect(() => {
    const meta = LANGS.find((l) => l.code === lang);
    document.documentElement.lang = meta.html;
    document.querySelector('meta[name="description"]')?.setAttribute('content', t.description);
    writeStorage('site-lang', lang);
  }, [lang, t]);

  // Suporte aos links antigos (#labs, #cursos...) e atalho de teclado da paleta.
  useEffect(() => {
    const applyHash = () => {
      const key = decodeURIComponent(location.hash.slice(1));
      if (LEGACY_HASH[key]) {
        setFilter(LEGACY_HASH[key]);
        setQuery('');
        requestAnimationFrame(() => document.getElementById('conteudos')?.scrollIntoView({ behavior: 'smooth' }));
      } else if (key) {
        // O navegador tenta rolar antes do React renderizar a secao; repete apos o render.
        requestAnimationFrame(() => document.getElementById(key)?.scrollIntoView());
      }
    };
    applyHash();
    window.addEventListener('hashchange', applyHash);
    return () => window.removeEventListener('hashchange', applyHash);
  }, []);

  // Ao digitar, a busca passa a valer para todas as categorias; ao limpar, volta o filtro anterior.
  const filterBefore = useRef(null);
  const onQuery = (value) => {
    if (value.trim() && !query.trim()) {
      filterBefore.current = filter;
      setFilter('all');
    } else if (!value.trim() && filterBefore.current) {
      setFilter(filterBefore.current);
      filterBefore.current = null;
    }
    setQuery(value);
  };

  const openPalette = useCallback(() => setPaletteOpen(true), []);

  useEffect(() => {
    const onKey = (e) => {
      const typing = /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName);
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((v) => !v);
      } else if (e.key === '/' && !typing) {
        e.preventDefault();
        setPaletteOpen(true);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    document.body.style.overflow = paletteOpen ? 'hidden' : '';
  }, [paletteOpen]);

  return (
    <>
      <a className="skip-link" href="#conteudo-principal">{t.skip}</a>
      <Nav t={t} lang={lang} onLang={setLang} active={active} filter={filter} progress={progress} onSearch={openPalette} />
      <main id="conteudo-principal">
        <Hero t={t} />
        <About t={t} lang={lang} />
        <Catalog t={t} lang={lang} filter={filter} onFilter={setFilter} query={query} onQuery={onQuery} />
        <SimulNet t={t} />
        <Featured t={t} />
        <Ravens t={t} />
        <EngenhariasIv t={t} lang={lang} />
        <Podcast t={t} />
        <Interviews t={t} />
        <Contact t={t} />
      </main>
      <Footer t={t} />
      <CommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} t={t} lang={lang} />
    </>
  );
}
