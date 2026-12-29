import { useEffect, useState } from 'react';
import { LANGS } from '../i18n.js';
import { useTheme } from '../hooks.js';

export const NAV_ITEMS = [
  { id: 'sobre', key: 'about' },
  { id: 'conteudos', key: 'content' },
  { id: 'simuladores', key: 'simulators' },
  { id: 'podcast', key: 'podcast' },
  { id: 'midia', key: 'media' },
  { id: 'contato', key: 'contact' },
];

// Bandeiras simplificadas em SVG (emoji de bandeira nao aparece no Windows).
const FLAGS = {
  pt: (
    <>
      <rect width="20" height="20" fill="#009b3a" />
      <path d="M10 3.2 17.4 10 10 16.8 2.6 10Z" fill="#ffdf00" />
      <circle cx="10" cy="10" r="3.6" fill="#002776" />
    </>
  ),
  en: (
    <>
      <rect width="20" height="20" fill="#fff" />
      {[0, 2, 4, 6, 8, 10, 12].map((i) => (
        <rect key={i} y={i * (20 / 13)} width="20" height={20 / 13} fill="#b22234" />
      ))}
      <rect width="9" height={(20 / 13) * 7} fill="#3c3b6e" />
    </>
  ),
  es: (
    <>
      <rect width="20" height="20" fill="#aa151b" />
      <rect y="5" width="20" height="10" fill="#f1bf00" />
    </>
  ),
};

// Mostra o icone do tema para o qual o botao muda: lua no claro, sol no escuro.
function ThemeToggle({ t }) {
  const [dark, toggle] = useTheme();
  const label = dark ? t.nav.light : t.nav.dark;
  return (
    <button type="button" className="theme-toggle" onClick={toggle} aria-label={label} title={label}>
      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        {dark ? (
          <>
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
          </>
        ) : (
          <path d="M20.5 14.5A8.5 8.5 0 0 1 9.5 3.5a8.5 8.5 0 1 0 11 11Z" />
        )}
      </svg>
    </button>
  );
}

function Flag({ code }) {
  return (
    <svg className="flag" viewBox="0 0 20 20" width="18" height="18" aria-hidden="true">
      {FLAGS[code]}
    </svg>
  );
}

// Links com filtro levam ao catalogo ja filtrado; nao sao secoes da pagina.
const FILTERED = NAV_ITEMS.filter((n) => n.filter).map((n) => n.filter);
export const SPY_IDS = NAV_ITEMS.filter((n) => !n.filter).map((n) => n.id);

function isActive(item, active, filter) {
  if (active !== 'conteudos') return !item.filter && active === item.id;
  if (item.filter) return filter === item.filter;
  return item.id === 'conteudos' && !FILTERED.includes(filter);
}

export default function Nav({ t, lang, onLang, active, filter, progress, onSearch }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const isMac = typeof navigator !== 'undefined' && /Mac|iPhone|iPad/.test(navigator.platform);

  return (
    <header className={`site-header${scrolled ? ' is-scrolled' : ''}`}>
      <div className="container nav-inner">
        <a className="brand" href="#topo" onClick={() => setOpen(false)}>
          <span className="brand-mark" aria-hidden="true">LP</span>
          <span className="brand-text">
            <span className="brand-name">Laerte Peotta</span>
            <span className="brand-sub">Prof. Dr. • UnB</span>
          </span>
        </a>

        <nav id="menu-principal" className={`menu${open ? ' is-open' : ''}`} aria-label="Principal">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={isActive(item, active, filter) ? 'is-active' : undefined}
              aria-current={isActive(item, active, filter) ? 'true' : undefined}
              onClick={() => setOpen(false)}
            >
              {t.nav[item.key]}
            </a>
          ))}
        </nav>

        <div className="nav-tools">
          <button type="button" className="search-trigger" onClick={onSearch} aria-label={t.nav.search}>
            <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
              <circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" strokeWidth="2" />
              <path d="m20 20-4.2-4.2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
            <span className="search-label">{t.nav.search}</span>
            <kbd>{isMac ? '⌘' : 'Ctrl'} K</kbd>
          </button>

          <ThemeToggle t={t} />

          <div className="lang-switcher" role="group" aria-label="Idioma / Language">
            {LANGS.map((l) => (
              <button
                key={l.code}
                type="button"
                className={lang === l.code ? 'is-active' : undefined}
                aria-pressed={lang === l.code}
                aria-label={l.name}
                onClick={() => onLang(l.code)}
              >
                <Flag code={l.code} />
                <span className="lang-code">{l.label}</span>
              </button>
            ))}
          </div>

          <button
            type="button"
            className={`menu-toggle${open ? ' is-open' : ''}`}
            aria-expanded={open}
            aria-controls="menu-principal"
            aria-label={open ? t.nav.close : t.nav.menu}
            onClick={() => setOpen((v) => !v)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>
      <div className="scroll-progress" style={{ transform: `scaleX(${progress})` }} aria-hidden="true" />
    </header>
  );
}
