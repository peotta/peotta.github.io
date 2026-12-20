import { useEffect } from 'react';
import GuideLayout from '../shared/GuideLayout.jsx';
import { GuideSection, Card, DashList } from '../shared/ui.jsx';
import LabCard from '../../labs/LabCard.jsx';

// Página do grupo de pesquisa RAVENS (guias/ravens.html).
const REPO = 'https://github.com/peotta/ravens';
const LAB = (n) => `https://peotta.github.io/ravens/labs/#/lab/${n}`;

const AREAS = [
  { dt: 'Cibersegurança e PQC', dd: 'Estudo de ameaças, defesa e criptografia pós-quântica (ML-KEM, ML-DSA, NIST).' },
  { dt: 'Redes e Emulação', dd: 'Experimentos com PNetLab, topologias, DNS, SMTP e tráfego seguro.' },
  { dt: 'Criptografia Aplicada', dd: 'Laboratórios com OpenSSL, AES-GCM, RSA, curvas elípticas e TLS 1.3.' },
  { dt: 'Ambientes de Teste', dd: 'Roteiros de Kali Linux, Metasploitable2 e práticas de ataque e defesa.' },
];

const OBJETIVOS = [
  ['Pesquisa aplicada', 'Produzir pesquisa científica aplicada em Cibersegurança e redes.'],
  ['Formação', 'Formar alunos de graduação e pós-graduação em temas avançados.'],
  ['Experimentação', 'Desenvolver soluções experimentais e provas de conceito.'],
  ['Integração', 'Integrar ensino, pesquisa e extensão em segurança cibernética.'],
  ['Impacto', 'Contribuir para o fortalecimento da segurança cibernética nacional.'],
  ['Documentação', 'Produzir roteiros reprodutíveis, claros e orientados à prática.'],
];

// Ordem da página original. texto junta os dois parágrafos de cada laboratório.
const LABS = [
  {
    n: '07',
    titulo: 'Lab 7 - Instalação do Kali Linux',
    texto:
      'Preparação da máquina Kali Linux para uso nos laboratórios de segurança ofensiva, análise e testes controlados. Pré-requisito para os laboratórios que utilizam ferramentas de segurança, validação de ambiente e experimentação em máquina virtual.',
    topicos: ['Kali Linux', 'Virtualização', 'Ambiente de laboratório'],
  },
  {
    n: '08',
    titulo: 'Lab 8 - Metasploitable 2 no VirtualBox e exploração controlada',
    texto:
      'Configuração do Metasploitable2 como ambiente vulnerável controlado para práticas de segurança e análise. Conteúdos: VirtualBox, rede Host-Only, varredura com Nmap e exploração do vsftpd 2.3.4 com Metasploit.',
    topicos: ['Metasploitable2', 'VirtualBox', 'Ambiente vulnerável'],
  },
  {
    n: '06',
    titulo: 'Lab 6 - PNetLab: Plataforma de Emulação de Redes',
    texto:
      'Guia essencial de instalação e uso do PNetLab para virtualização de redes e Cibersegurança com suporte a múltiplos fabricantes. Conteúdos: virtualização KVM/QEMU, suporte a imagens Cisco, Fortinet, Mikrotik e Linux, simulação de ataques e incidentes de segurança.',
    topicos: ['PNetLab', 'Virtualização', 'Redes', 'Emulação'],
  },
  {
    n: '03',
    titulo: 'Lab 3 - Criptografia Pós-Quântica com OpenSSL 3.5',
    texto:
      'Troca de chaves e assinaturas pós-quânticas padronizadas pelo NIST, executadas diretamente no OpenSSL 3.5. Conteúdos: ML-KEM, ML-DSA e SLH-DSA, PKI de laboratório, TLS 1.3 híbrido (X25519MLKEM768) e custo em bytes frente a RSA e ECC.',
    topicos: ['PQC', 'ML-KEM', 'ML-DSA', 'OpenSSL 3.5', 'TLS 1.3'],
  },
  {
    n: '01',
    titulo: 'Lab 1 - Criptografia Simétrica',
    texto:
      'Uso prático de algoritmos simétricos como AES, ChaCha20 e seus modos de operação, com cifra autenticada e HMAC. Conteúdos: ECB, CBC, CFB, OFB e CTR, vetor de inicialização, AEAD, HMAC e desempenho com OpenSSL.',
    topicos: ['AES', 'ChaCha20', 'AEAD', 'HMAC', 'OpenSSL'],
  },
  {
    n: '02',
    titulo: 'Lab 2 - Criptografia Assimétrica, Assinaturas e Hash',
    texto:
      'Aplicação de RSA, curvas elípticas e funções hash em cifragem, assinatura digital e acordo de chaves. Conteúdos: RSA-OAEP, RSA-PSS, Ed25519, X25519, HKDF, cifragem híbrida e armazenamento de senhas.',
    topicos: ['RSA', 'Ed25519', 'X25519', 'HKDF', 'Hash'],
  },
  {
    n: '04',
    titulo: 'Lab 4 - DNS',
    texto:
      'Compreensão da resolução de nomes, registros DNS e práticas seguras de infraestrutura. Conteúdos: dig, TTL, DNSSEC, CAA, transferência de zona e análise de riscos de amplificação.',
    topicos: ['DNS', 'dig', 'DNSSEC', 'CAA'],
  },
  {
    n: '05',
    titulo: 'Lab 5 - Enviando e-mail via SMTP do Google',
    texto:
      'Compreensão do fluxo SMTP autenticado com STARTTLS e boas práticas no uso de correio eletrônico seguro. Conteúdos: senhas de aplicativo, handshake TLS, cabeçalhos SMTP, envio automatizado e autenticação.',
    topicos: ['SMTP', 'Gmail', 'STARTTLS', 'Python'],
  },
];

const TOC = [
  {
    id: 'topo',
    label: 'RAVENS',
    secoes: [
      { id: 'grupo', label: 'Grupo' },
      { id: 'objetivos', label: 'Objetivos' },
      { id: 'repositorio', label: 'Repositório' },
      { id: 'laboratorios', label: 'Laboratórios' },
      { id: 'contribuir', label: 'Como contribuir' },
    ],
  },
];

// Bloco de comandos: o <pre> fica fora do controle do React porque o /assets/js/terminal.js
// o envolve na moldura do terminal (com o botão Copiar).
const escapa = (t) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
function Comandos({ texto }) {
  return <div dangerouslySetInnerHTML={{ __html: `<pre>${escapa(texto)}</pre>` }} />;
}

function Hero() {
  return (
    <section className="hero guide-hero" id="topo" aria-labelledby="ravens-title">
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="eyebrow">Pesquisa - Laboratórios - Redes - Segurança</p>
          <h1 id="ravens-title">Ravens Research Group on Advanced Vulnerability Exploration and Network Security</h1>
          <p className="hero-text">
            Grupo de pesquisa dedicado ao estudo avançado de Cibersegurança, redes de computadores, vulnerabilidades, defesa cibernética
            e análise de ameaças.
          </p>
          <p className="hero-text">
            Esta página reúne a visão geral do grupo, os laboratórios disponíveis no repositório e as orientações para uso acadêmico e
            experimental, incluindo preparação de ambiente Kali Linux.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href={REPO} target="_blank" rel="noreferrer">
              Abrir repositório <span aria-hidden="true">↗</span>
            </a>
            <a className="button button-ghost" href="#laboratorios">
              Ver laboratórios
            </a>
          </div>
        </div>
        <div className="ravens-hero-logo">
          <img src="/assets/img/ravens-logo.webp" alt="Logo do Ravens Research Group" width="260" height="260" />
        </div>
      </div>
    </section>
  );
}

export default function RavensApp() {
  // Depois da hidratação, garante o terminal nos blocos de comando (o script é idempotente).
  useEffect(() => {
    window.ptTerminal?.();
  }, []);

  return (
    <GuideLayout toc={TOC} brandSub="pesquisa / grupo RAVENS" menuLabel="Seções da página" hero={<Hero />}>
      <GuideSection id="grupo" title="Grupo de Pesquisa RAVENS">
        <dl className="g2 ravens-areas">
          {AREAS.map((a) => (
            <div key={a.dt} className="card">
              <dt>{a.dt}</dt>
              <dd>{a.dd}</dd>
            </div>
          ))}
        </dl>
        <div className="g2">
          <Card title="Visão do grupo">
            <p className="muted">
              O RAVENS atua na interseção entre pesquisa acadêmica, formação de recursos humanos e aplicações práticas em segurança
              digital.
            </p>
            <p className="muted">
              O grupo desenvolve estudos, projetos e experimentos em Cibersegurança, redes, vulnerabilidades, defesa cibernética e análise
              de ameaças.
            </p>
            <ul className="tag-cloud tag-cloud-sm" aria-label="Temas do grupo">
              {['Network Security', 'Threat Hunting', 'CTI', 'Criptografia', 'Fraudes Digitais'].map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </Card>
          <Card title="Linhas de atuação">
            <DashList
              items={[
                'Segurança em redes de computadores.',
                'Detecção e mitigação de ataques cibernéticos.',
                'Análise de malware e ameaças avançadas.',
                'Cyber Threat Intelligence e Threat Hunting.',
                'Criptografia aplicada e protocolos seguros.',
                'Fraudes digitais e segurança bancária.',
              ]}
            />
          </Card>
        </div>
      </GuideSection>

      <GuideSection id="objetivos" title="Objetivos do RAVENS">
        <div className="g3">
          {OBJETIVOS.map(([t, d]) => (
            <Card key={t} title={t}>
              <p className="muted">{d}</p>
            </Card>
          ))}
        </div>
      </GuideSection>

      <GuideSection id="repositorio" title="Repositório e estrutura">
        <div className="g2">
          <Card title="Como usar">
            <ol className="number-list">
              <li>Clone o repositório.</li>
              <li>Entre na pasta do projeto.</li>
              <li>Escolha o roteiro desejado.</li>
              <li>Registre evidências, comandos, saídas, chaves, certificados e prints.</li>
            </ol>
            <Comandos texto={'git clone https://github.com/peotta/ravens.git\ncd ravens'} />
            <p>
              <a className="button button-primary button-sm" href={REPO} target="_blank" rel="noreferrer">
                Acessar GitHub <span aria-hidden="true">↗</span>
              </a>
            </p>
          </Card>
          <Card title="Pré-requisitos">
            <DashList
              items={[
                'Linux, macOS ou Windows 10/11 com WSL.',
                'OpenSSL.',
                'dnsutils ou bind9-dnsutils.',
                'Python 3, quando necessário.',
                'Conta Google com autenticação em dois fatores e senha de app para o laboratório SMTP.',
                'Para os laboratórios de segurança ofensiva, instalar uma máquina Kali Linux conforme o roteiro indicado no Lab Kali 01.',
              ]}
            />
            <Comandos texto="sudo apt update && sudo apt install -y openssl dnsutils python3" />
            <p>
              <a className="button button-ghost button-sm" href={LAB('07')} target="_blank" rel="noreferrer">
                Pré-requisito - Instalar Kali Linux <span aria-hidden="true">↗</span>
              </a>
            </p>
          </Card>
        </div>
      </GuideSection>

      <GuideSection id="laboratorios" title="Laboratórios">
        <div className="g2">
          {LABS.map((l) => (
            <LabCard
              key={l.n}
              id={`lab-${l.n}`}
              num={`Laboratório ${l.n}`}
              titulo={l.titulo}
              texto={l.texto}
              topicos={l.topicos}
              href={LAB(l.n)}
              acao="Abrir laboratório"
              externo
            />
          ))}
        </div>
      </GuideSection>

      <GuideSection id="contribuir" title="Como contribuir">
        <div className="g2">
          <Card title="Contribuição">
            <ol className="number-list">
              <li>Abra uma issue com sua sugestão.</li>
              <li>Faça um fork do repositório.</li>
              <li>Envie um pull request com as modificações.</li>
              <li>Mantenha o conteúdo em português e reprodutível.</li>
            </ol>
          </Card>
          <Card title="Sugestões futuras">
            <p className="muted">Novos laboratórios podem abordar TLS, mTLS, Zero Trust, Wireshark, tcpdump e forense digital.</p>
            <p className="callout">Conteúdo sob CC BY-NC 4.0, salvo indicação contrária.</p>
          </Card>
        </div>
      </GuideSection>
    </GuideLayout>
  );
}
