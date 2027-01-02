import { useEffect, useState } from 'react';
import { engenhariasIv, profiles, SPOTIFY_URL } from '../data.js';
import { lerHash } from '../hooks.js';
import { awards, pubGroup, publications, registrations } from '../publicacoes.js';
import Records from './Records.jsx';

function SectionHead({ id, title, lead }) {
  return (
    <div className="section-head">
      <h2 id={id}>{title}</h2>
      {lead && <p className="lead">{lead}</p>}
    </div>
  );
}

const PUB_TYPES = ['journal', 'conference', 'book'];

// Ancoras que abrem a lista de producao ja na visao correspondente.
const HASH_VIEW = {
  publicacoes: { kind: 'pubs', type: 'journal' },
  periodicos: { kind: 'pubs', type: 'journal' },
  congressos: { kind: 'pubs', type: 'conference' },
  capitulos: { kind: 'pubs', type: 'book' },
  livros: { kind: 'pubs', type: 'book' },
  premios: { kind: 'awards' },
  registros: { kind: 'regs' },
};

export function About({ t, lang }) {
  const [view, setView] = useState(null);

  useEffect(() => {
    const apply = () => {
      const target = HASH_VIEW[lerHash()];
      if (target) setView(target);
    };
    apply();
    window.addEventListener('hashchange', apply);
    return () => window.removeEventListener('hashchange', apply);
  }, []);

  const close = () => {
    setView(null);
    // Sai da ancora do popup para que o mesmo link possa abrir de novo.
    if (HASH_VIEW[lerHash()]) history.replaceState(null, '', '#sobre');
  };
  const current = (kind, type) => view?.kind === kind && (kind !== 'pubs' || view.type === type);
  const count = (type) => publications.filter((p) => pubGroup(p) === type).length;
  const producao = [
    ...PUB_TYPES.map((k) => ({ id: k, label: t.pubs.types[k], total: count(k), view: { kind: 'pubs', type: k } })),
    { id: 'awards', label: t.pubs.tabs.awards, total: awards.length, view: { kind: 'awards' } },
    { id: 'regs', label: t.pubs.software, total: registrations.length, view: { kind: 'regs' } },
  ];
  const viewCount = !view ? 0 : view.kind === 'pubs' ? count(view.type) : view.kind === 'awards' ? awards.length : registrations.length;

  return (
    <section id="sobre" className="section" aria-labelledby="sobre-title">
      <div className="container">
        <SectionHead id="sobre-title" title={t.about.title} />
        <div className="about-grid">
          <article className="card">
            <h3>{t.about.pathTitle}</h3>
            <p>{t.about.p1}</p>
            <p>{t.about.p2}</p>
            <nav className="path-links" aria-label={t.pubs.label}>
              <div className="path-head">
                <span className="path-label">{t.pubs.label}</span>
                <a className="path-all" href="/publicacoes.html" hrefLang="pt-BR">
                  {t.pubs.page} <span aria-hidden="true">→</span>
                </a>
              </div>
              <ul>
                {producao.map((x) => (
                  <li key={x.id}>
                    <button type="button" aria-current={current(x.view.kind, x.view.type) ? 'true' : undefined} onClick={() => setView(x.view)}>
                      <span className="path-count">{x.total}</span> <span>{x.label}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </nav>
          </article>
          <aside className="card">
            <dl className="focus-list">
              {t.metrics.map((m) => (
                <div key={m.title}>
                  <dt>{m.title}</dt>
                  <dd>
                    {m.link && m.text.includes(m.linkWord) ? (
                      <>
                        {m.text.split(m.linkWord)[0]}
                        <a className="inline-link" href={m.link} target="_blank" rel="noreferrer">{m.linkWord}</a>
                        {m.text.split(m.linkWord).slice(1).join(m.linkWord)}
                      </>
                    ) : m.text}
                  </dd>
                  {m.detail && <dd className="focus-detail">{m.detail}</dd>}
                </div>
              ))}
            </dl>
          </aside>
        </div>
        <section className="card about-areas" aria-labelledby="areas-title">
          <h3 id="areas-title">{t.work.title}</h3>
          <ul className="tag-cloud">
            {t.work.tags.map((tag) => (
              <li key={tag}>{tag}</li>
            ))}
          </ul>
        </section>
        <Records t={t} lang={lang} view={view} count={viewCount} onClose={close} />
      </div>
    </section>
  );
}

// Mesmo modelo visual do podcast; textos e link em data.js.
export function EngenhariasIv({ t, lang }) {
  const e = engenhariasIv;
  return (
    <section id="engenharias-iv" className="section" aria-labelledby="engenharias-iv-title">
      <div className="container podcast-grid">
        <div className="podcast-copy">
          <h2 id="engenharias-iv-title">{e.title[lang]}</h2>
          <p className="lead">{e.text[lang]}</p>
          <ul className="check-list">
            {e.topics[lang].map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
          <a className="button button-primary" href={e.href} target="_blank" rel="noreferrer">
            {e.cta[lang]} <span aria-hidden="true">↗</span>
            <span className="sr-only"> ({t.catalog.external})</span>
          </a>
        </div>
        <a className="podcast-cover" href={e.href} target="_blank" rel="noreferrer">
          <img src={e.image} alt={e.alt[lang]} width="680" height="680" loading="lazy" />
        </a>
      </div>
    </section>
  );
}

export function Podcast({ t }) {
  return (
    <section id="podcast" className="section" aria-labelledby="podcast-title">
      <div className="container podcast-grid">
        <div className="podcast-copy">
          <h2 id="podcast-title">{t.podcast.title}</h2>
          <p className="lead">{t.podcast.text}</p>
          <a className="button button-primary" href={SPOTIFY_URL} target="_blank" rel="noreferrer">
            {t.podcast.listen} <span aria-hidden="true">↗</span>
          </a>
        </div>
        <a className="podcast-cover" href={SPOTIFY_URL} target="_blank" rel="noreferrer">
          <img src="/assets/img/latencia-zero-podcast.webp" alt={t.podcast.alt} loading="lazy" />
        </a>
      </div>
    </section>
  );
}

export function Contact({ t }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText('peotta@gmail.com');
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = 'mailto:peotta@gmail.com';
    }
  };

  return (
    <section id="contato" className="section" aria-labelledby="contato-title">
      <div className="container">
        <SectionHead id="contato-title" title={t.contact.title} lead={t.contact.lead} />
        <div className="contact-hero card">
          <div>
            <span className="contact-label">{t.contact.email}</span>
            <a className="contact-email" href="mailto:peotta@gmail.com">peotta@gmail.com</a>
          </div>
          <button type="button" className="button button-primary" onClick={copy} aria-live="polite">
            {copied ? `✓ ${t.contact.copied}` : t.contact.copy}
          </button>
        </div>
        <ul className="profile-grid">
          {profiles
            .filter((p) => p.id !== 'email')
            .map((p) => (
              <ProfileCard key={p.id} p={p} t={t} />
            ))}
        </ul>
      </div>
    </section>
  );
}

// Cartão de perfil: usado no contato da página inicial e na página de publicações.
export function ProfileCard({ p, t }) {
  return (
    <li>
      <a className="profile-card" href={p.href} target="_blank" rel="noreferrer">
        <span className="profile-icon" aria-hidden="true">{p.icon}</span>
        <span className="profile-body">
          <strong>{t.contact.profileLabels[p.id] ?? p.label}</strong>
          <span className="muted">{t.contact.profiles[p.id]}</span>
          <code>{p.value}</code>
        </span>
        <span className="profile-arrow" aria-hidden="true">↗</span>
      </a>
    </li>
  );
}

// Comeca igual ao HTML pre-renderizado e atualiza depois de montar (a hidratacao nao troca o texto sozinha).
export function Ano() {
  const [ano, setAno] = useState(__ANO_BUILD__);
  useEffect(() => setAno(new Date().getFullYear()), []);
  return <span>{ano}</span>;
}

// Linha do rodapé de todas as páginas React (a mesma em pt, en e es).
export const FOOTER_TEXT = 'Prof. Dr. Laerte Peotta de Melo - Universidade de Brasília (UnB) - Departamento de Engenharia Elétrica.';

export function Footer({ t }) {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <p>
          <span className="prompt">©</span> <Ano /> {FOOTER_TEXT}
        </p>
        <div className="footer-links">
          <a href="#topo">{t.footer.top} ↑</a>
        </div>
      </div>
    </footer>
  );
}
