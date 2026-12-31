import GuideLayout from '../guias/shared/GuideLayout.jsx';
import { GuideSection } from '../guias/shared/ui.jsx';
import LabCard from './LabCard.jsx';

// Índice dos laboratórios práticos (labs/index.html).
const ROTEIROS = [
  {
    id: 'lab01',
    num: 'Laboratório 01',
    titulo: 'Reconhecimento Passivo com Kismet',
    texto: 'Mapeamento de redes IEEE 802.11 sem emitir quadros, detecção de access points e clientes ocultos, e configuração de IDS sem fio.',
    topicos: ['Kismet', '802.11', 'WIDS', 'RF Recon'],
    href: '/labs/lab01-reconhecimento.html',
  },
  {
    id: 'lab02',
    num: 'Laboratório 02',
    titulo: 'Captura & Análise com Wireshark',
    texto: 'Inspeção profunda de frames de gerenciamento, controle e dados 802.11, beacon frames e decodificação do handshake EAPOL de 4 vias.',
    topicos: ['Wireshark', 'EAPOL', 'Beacon Frames', 'PCAP'],
    href: '/labs/lab02-captura.html',
  },
  {
    id: 'lab03',
    num: 'Laboratório 03',
    titulo: 'Protocolos & Handshakes WPA2 / WPA3',
    texto: 'Estudo comparativo entre a segurança do WPA2-PSK (troca EAPOL e vulnerabilidade a dicionário) e o WPA3 SAE (Dragonfly / ECC).',
    topicos: ['WPA2', 'WPA3-SAE', 'Dragonfly', 'Criptografia'],
    href: '/labs/lab03-protocolos.html',
  },
  {
    id: 'lab04',
    num: 'Laboratório 04',
    titulo: 'Simulação de Ataques & Defesa',
    texto: 'Análise de ataques de desautenticação (Deauth), Evil Twin, Rogue AP e implementação de contra-medidas defensivas com 802.11w (PMF).',
    topicos: ['Deauth Attack', 'Rogue AP', '802.11w PMF', 'Hardening'],
    href: '/labs/lab04-ataques.html',
  },
  {
    id: 'lab05',
    num: 'Laboratório 05',
    titulo: 'Arsenal de Ferramentas & Pentest',
    texto: 'Domínio das ferramentas de auditoria e pentest wireless: Aircrack-ng, Airodump-ng, Aireplay-ng, Reaver, Hashcat e fluxos profissionais.',
    topicos: ['Aircrack-ng', 'Kali Linux', 'Hashcat', 'Pentest'],
    href: '/labs/lab05-ferramentas.html',
  },
];

const REPOSITORIOS = [
  {
    id: 'wireshark-unb',
    num: 'Repositório & Roteiros • UnB',
    titulo: 'Análise de Tráfego com Wireshark',
    texto:
      'Laboratórios práticos de captura e dissecação de protocolos TCP/IP, DNS, HTTP/HTTPS, Telnet/SSH e análise de tráfego de rede desenvolvidos na Universidade de Brasília.',
    topicos: ['Wireshark', 'TCP/IP', 'DNS', 'Forense de Rede'],
    href: 'https://github.com/peotta/lab-wireshark-unb/tree/main',
  },
  {
    id: 'kali-docker',
    num: 'Ambiente em Contêiner',
    titulo: 'Kali Linux em Contêiner Docker',
    texto:
      'Ambiente de experimentação prático, leve e isolado para testes de invasão e auditoria de segurança baseado em Docker e Kali Linux para estudantes e pesquisadores.',
    topicos: ['Kali Linux', 'Docker', 'Contêineres', 'Pentest'],
    href: 'https://github.com/peotta/lab-kali-docker',
  },
];

const TOC = [
  {
    id: 'topo',
    label: 'Laboratórios',
    secoes: [
      { id: 'roteiros', label: 'Roteiros de segurança Wi-Fi' },
      { id: 'repositorios', label: 'Repositórios e ambientes' },
    ],
  },
];

function Hero() {
  return (
    <section className="hero guide-hero" id="topo" aria-labelledby="labs-title">
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="eyebrow">Ambiente Prático de Ensino & Pesquisa</p>
          <h1 id="labs-title">Laboratórios Práticos de Redes & Segurança</h1>
          <p className="hero-text">
            Roteiros estruturados para experimentação controlada em cibersegurança, análise de tráfego, protocolos IEEE 802.11, ataques de
            autenticação e mitigação defensiva.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#roteiros">
              Ver roteiros
            </a>
            <a className="button button-ghost" href="/guias/wifi.html">
              Guia Wi-Fi
            </a>
            <a className="button button-ghost" href="/Simul-Net/">
              Simul-Net
            </a>
            <a className="button button-ghost" href="/certificacoes/ccna.html">
              CCNA
            </a>
          </div>
        </div>

        <dl className="card hero-summary">
          <div>
            <dt>Roteiros de segurança Wi-Fi</dt>
            <dd>5 laboratórios, do reconhecimento à defesa</dd>
          </div>
          <div>
            <dt>Repositórios e ambientes</dt>
            <dd>Wireshark (UnB) e Kali Linux em Docker</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}

export default function LabsIndexApp() {
  return (
    <GuideLayout toc={TOC} brandSub="laboratórios práticos" menuLabel="Seções da página" hero={<Hero />}>
      <GuideSection id="roteiros" title="Roteiros de segurança Wi-Fi">
        <div className="g2">
          {ROTEIROS.map((lab) => (
            <LabCard key={lab.id} {...lab} acao={`Iniciar ${lab.num}`} />
          ))}
        </div>
      </GuideSection>
      <GuideSection id="repositorios" title="Repositórios e ambientes">
        <div className="g2">
          {REPOSITORIOS.map((lab) => (
            <LabCard key={lab.id} {...lab} acao="Acessar no GitHub" externo />
          ))}
        </div>
      </GuideSection>
    </GuideLayout>
  );
}
