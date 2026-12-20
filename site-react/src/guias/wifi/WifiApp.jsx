import GuideLayout from '../shared/GuideLayout.jsx';
import { Codes, GuideSection } from '../shared/ui.jsx';

// Página dos laboratórios de segurança Wi-Fi (piloto da migração das páginas estáticas para o React).
const REPO = 'https://github.com/peotta/lab-wifi';

const LABS = [
  {
    id: 'lab01',
    num: 'Laboratório 01',
    titulo: 'Reconhecimento Passivo com Kismet',
    texto:
      'Mapeamento de redes IEEE 802.11 sem enviar pacotes. Identificação de APs, clientes, protocolos e probe requests. Uso do Kismet como IDS na própria rede.',
    topicos: ['Monitor Mode', 'Kismet', 'Probe Request', 'IDS'],
    href: '/labs/lab01-reconhecimento.html',
  },
  {
    id: 'lab02',
    num: 'Laboratório 02',
    titulo: 'Captura de Tráfego com Wireshark e tcpdump',
    texto:
      'Captura e análise de frames 802.11 em modo monitor. Filtragem de handshakes EAPOL, beacons e probe responses. Análise forense de capturas PCAP.',
    topicos: ['Wireshark', 'tcpdump', 'PCAP', 'EAPOL'],
    href: '/labs/lab02-captura.html',
  },
  {
    id: 'lab03',
    num: 'Laboratório 03',
    titulo: 'Análise de Protocolos e Criptografia WPA2/WPA3',
    texto:
      'Estudo dos mecanismos de autenticação 4-Way Handshake, SAE/Dragonfly (WPA3), PMF e PMKID. Comparação entre WEP, WPA, WPA2 e WPA3.',
    topicos: ['WPA2', 'WPA3', '4-Way Handshake', 'SAE'],
    href: '/labs/lab03-protocolos.html',
  },
  {
    id: 'lab04',
    num: 'Laboratório 04',
    titulo: 'Ataques a Redes Wi-Fi e Contramedidas',
    texto:
      'Demonstração de ataques em ambiente isolado: desautenticação, Evil Twin, PMKID attack e WPS PIN. Análise de impacto e contramedidas para cada vetor.',
    topicos: ['DeAuth', 'Evil Twin', 'PMKID', 'WPS'],
    href: '/labs/lab04-ataques.html',
  },
  {
    id: 'lab05',
    num: 'Laboratório 05 · Referência de Ferramentas',
    titulo: 'Ferramentas de Auditoria Wi-Fi - Kismet · Aircrack-ng · Reaver · Wifite',
    texto:
      'Roteiro completo de auditoria com as principais ferramentas da suite Aircrack-ng, Kismet, Reaver e Wifite. Inclui setup do ambiente, adaptadores recomendados, acesso point de laboratório, fluxo de auditoria e hardening.',
    topicos: ['Kismet', 'Aircrack-ng', 'Reaver', 'Wifite', 'Hashcat', 'Hardening'],
    href: '/labs/lab05-ferramentas.html',
  },
];

const RESUMO = [
  { dt: 'Laboratórios', dd: '5 roteiros práticos' },
  { dt: 'Padrão', dd: 'IEEE 802.11 a/b/g/n/ac' },
  { dt: 'Protocolos', dd: 'WPA2 e WPA3' },
  { dt: 'Ambiente', dd: 'Kali Linux e Parrot OS' },
  { dt: 'Certificações', dd: 'CEH, eJPT e OSCP' },
];

const TOC = [
  {
    id: 'topo',
    label: 'Visão geral',
    secoes: [
      { id: 'aviso', label: 'Aviso legal' },
      { id: 'laboratorios', label: 'Laboratórios' },
    ],
  },
];

function Hero() {
  return (
    <section className="hero guide-hero" id="topo" aria-labelledby="wifi-title">
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="eyebrow">Segurança em redes sem fio / IEEE 802.11</p>
          <h1 id="wifi-title">Laboratórios de Segurança Wi-Fi</h1>
          <p className="hero-text">
            Série de laboratórios práticos sobre análise, auditoria e defesa de redes IEEE 802.11. Material desenvolvido para disciplinas
            de segurança cibernética, pentests autorizados e preparação para certificações CEH, eJPT e OSCP.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#laboratorios">
              Ver laboratórios
            </a>
            <a className="button button-ghost" href={REPO} target="_blank" rel="noreferrer">
              Material completo no GitHub <span aria-hidden="true">↗</span>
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

function Aviso() {
  return (
    <GuideSection id="aviso" title="Aviso legal">
      <p className="callout">
        Execute as atividades destes laboratórios <strong>somente em redes próprias</strong> ou com{' '}
        <strong>autorização explícita e por escrito</strong> do responsável. No Brasil, acesso não autorizado é crime tipificado na{' '}
        <strong>Lei 12.737/2012</strong> e no <strong>Marco Civil da Internet (Lei 12.965/2014)</strong>. Todo o material é
        exclusivamente educacional.
      </p>
    </GuideSection>
  );
}

function Laboratorios() {
  return (
    <GuideSection
      id="laboratorios"
      title="Laboratórios"
      lead="Os quatro primeiros roteiros seguem a ordem do reconhecimento à defesa. O quinto reúne as ferramentas usadas ao longo da série."
    >
      <div className="g2">
        {LABS.map((lab) => (
          <article key={lab.id} id={lab.id} className="card disc-card">
            <p className="disc-foco">{lab.num}</p>
            <h3>{lab.titulo}</h3>
            <p className="muted">{lab.texto}</p>
            <Codes items={lab.topicos} />
            <p>
              <a className="button button-primary button-sm" href={lab.href}>
                Acessar laboratório <span aria-hidden="true">→</span>
              </a>
            </p>
          </article>
        ))}
      </div>
      <p className="note">
        A teoria de cada laboratório, os arquivos de apoio e as atualizações estão no repositório{' '}
        <a href={REPO} target="_blank" rel="noreferrer">
          github.com/peotta/lab-wifi
        </a>
        .
      </p>
    </GuideSection>
  );
}

export default function WifiApp() {
  return (
    <GuideLayout toc={TOC} brandSub="laboratórios / segurança Wi-Fi" menuLabel="Seções da página" hero={<Hero />}>
      <Aviso />
      <Laboratorios />
    </GuideLayout>
  );
}
