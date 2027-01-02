import { useEffect, useState } from 'react';
import GuideLayout from '../shared/GuideLayout.jsx';
import { GuideSection } from '../shared/ui.jsx';
import Painel from './Painel.jsx';
import Avaliacao from './Avaliacao.jsx';
import { secoesDoCurso } from './conteudo.js';

// Curso Linux Essentials & Security (guias/index-linux.html): módulos com aulas, avaliações
// objetivas por módulo, painel de progresso e referências. O texto das seções fica em conteudo.html.
const SECOES = secoesDoCurso();
const MODULOS = ['m1', 'm2', 'm3', 'm4'];

const MODULO = (id, label, aulas) => ({
  id,
  label,
  secoes: [...aulas.map((a, i) => ({ id: `${id}-a${i + 1}`, label: a })), { id: `quiz-${id}`, label: 'Avaliação do módulo' }],
});

const TOC = [
  {
    id: 'topo',
    label: 'Curso',
    secoes: [
      { id: 'dashboard', label: 'Dashboard' },
      { id: 'mapa', label: 'Mapa do curso' },
    ],
  },
  MODULO('m1', '1 · Fundamentos Linux', [
    'Unix, GNU/Linux e distribuições',
    'Kernel, shell e syscalls',
    'Hierarquia de diretórios (FHS)',
    'Navegação, arquivos e pipes',
  ]),
  MODULO('m2', '2 · Administração Linux', [
    'Usuários, grupos e identidade',
    'Permissões em arquivos',
    'Processos e serviços',
    'Pacotes, logs e cron',
  ]),
  MODULO('m3', '3 · Linux para Redes', [
    'Interfaces, endereços e modelo TCP/IP',
    'Portas, sockets e serviços',
    'DNS e resolução de nomes',
    'Rotas, troubleshooting e captura',
  ]),
  MODULO('m4', '4 · Segurança Linux', [
    'Princípios de hardening',
    'Logs e investigação de autenticação',
    'Firewall de host',
    'SSH seguro e auditoria defensiva',
  ]),
  {
    id: 'diretorios',
    label: 'Referências',
    secoes: [
      { id: 'diretorios', label: 'Diretórios' },
      { id: 'permissoes', label: 'Permissões' },
      { id: 'lab', label: 'Ambiente de laboratório' },
      { id: 'glossario', label: 'Glossário técnico' },
      { id: 'cheatsheet', label: 'Referência rápida' },
      { id: 'rubrica', label: 'Rubrica de avaliação' },
    ],
  },
];

const RESUMO = [
  { dt: '01 · Fundamentos', dd: 'Kernel, shell, FHS, navegação e documentação.' },
  { dt: '02 · Administração', dd: 'Usuários, permissões, processos, pacotes e logs.' },
  { dt: '03 · Redes', dd: 'Interfaces, DNS, rotas, portas e diagnóstico TCP/IP.' },
  { dt: '04 · Segurança', dd: 'Hardening, SSH, firewall, auditoria e fail2ban.' },
];

function Hero() {
  return (
    <section className="hero guide-hero" id="topo" aria-labelledby="inicio">
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="eyebrow">Curso online · Linux · Redes · Segurança</p>
          <h1 id="inicio">Linux Essentials &amp; Security</h1>
          <p className="hero-text">
            Curso voltado para alunos de Engenharia de Redes: fundamentos do SO, administração, diagnóstico de redes e segurança
            defensiva em ambientes reais com Linux.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#m1">
              Começar pelo Módulo 1
            </a>
            <a className="button button-ghost" href="#dashboard">
              Ver meu progresso
            </a>
          </div>
        </div>
        <dl className="card hero-summary">
          {RESUMO.map((r) => (
            <div key={r.dt}>
              <dt>{r.dt}</dt>
              <dd>{r.dd}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

export default function CursoLinuxApp() {
  // Notas das avaliações (0 a 100). Começam em zero no HTML pré-renderizado e são lidas do navegador.
  const [notas, setNotas] = useState({ m1: 0, m2: 0, m3: 0, m4: 0 });

  useEffect(() => {
    const lidas = {};
    MODULOS.forEach((m) => {
      try {
        lidas[m] = Number(localStorage.getItem(`linux-course-${m}`) || 0);
      } catch {
        lidas[m] = 0;
      }
    });
    setNotas(lidas);
    window.ptTerminal?.();
  }, []);

  const registrarNota = (m, pct) => setNotas((n) => ({ ...n, [m]: pct }));

  return (
    <GuideLayout toc={TOC} brandSub="cursos / Linux Essentials & Security" menuLabel="Seções do curso" hero={<Hero />}>
      <p className="callout">
        <strong>Critério pedagógico:</strong> nenhum comando aparece sem finalidade. O aluno deve saber <em>o que</em> está
        observando, <em>por que</em> aquele comando existe e <em>qual risco</em> está sendo gerenciado.
      </p>

      <p className="callout">
        <strong>Carga horária:</strong> 40 horas.{' '}
        <strong>Pré-requisitos:</strong> noções de redes (modelo TCP/IP, endereço IPv4 e máscara de sub-rede) e um computador com
        virtualização habilitada, 8 GB de RAM e 50 GB livres em disco para as duas máquinas virtuais do laboratório. Não é
        necessário conhecer Linux.
      </p>

      <GuideSection id="dashboard" kicker="Painel" title="Dashboard do aluno">
        <Painel notas={notas} />
      </GuideSection>

      {SECOES.map((s) => (
        <GuideSection
          key={s.id}
          id={s.id}
          kicker={s.kicker}
          title={s.titulo}
          lead={s.lead && <span dangerouslySetInnerHTML={{ __html: s.lead }} />}
          className={MODULOS.includes(s.id) ? 'curso-modulo' : undefined}
        >
          <div className="curso-conteudo" dangerouslySetInnerHTML={{ __html: s.html }} />
          {s.avaliacao && <Avaliacao modulo={s.avaliacao} onNota={registrarNota} />}
        </GuideSection>
      ))}
    </GuideLayout>
  );
}
