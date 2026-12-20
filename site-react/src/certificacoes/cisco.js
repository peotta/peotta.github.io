// Planos Cisco (CCNA, CCNA Cybersecurity e CCST): estrutura didática comum em 7 partes.
// Os dados de ficha e de domínios vêm somente das páginas oficiais da Cisco (consulta em CONSULTA).
// partes: ids das seções de conteudo/<chave>.html, na ordem; itens com @ são gerados pelo componente:
//   @ficha (ficha do exame), @dominios (tabela de domínios), @semanas (todas as semanas),
//   @praticas (resumo das práticas) e @cronograma (cronograma resumido, calculado das semanas).

export const CONSULTA = '20/12/2026';

export const PARTES = [
  'A certificação',
  'O que cai na prova',
  'Como estudar',
  'Plano semanal',
  'Prática',
  'Reta final',
  'Exame e agendamento',
];

export const CISCO = {
  ccna: {
    partes: [
      ['plano-de-estudos-ccna-cisco-200-301', 'objetivo-do-plano', '@ficha'],
      ['@dominios'],
      [
        'estratégia-geral-de-estudo',
        'organização-de-cada-sessão-de-60-minutos',
        'regra-de-estudo-para-subnetting',
        'ferramentas-recomendadas',
      ],
      ['plano-semanal-completo-16-semanas', '@semanas'],
      ['@praticas', 'checklist-de-comandos-essenciais'],
      ['temas-prioritários-para-aprovação', 'critério-para-marcar-a-prova', '@cronograma', 'observações-finais'],
      ['exame', 'referencias'],
    ],
    secaoDominios: 'domínios-do-exame-ccna-200-301',
    secaoCronograma: 'cronograma-resumido',
    ficha: [
      ['Exame', '200-301 CCNA v1.1'],
      ['Nome oficial', 'Implementing and Administering Cisco Solutions'],
      ['Duração', '120 minutos'],
      ['Preço', 'US$ 300 ou Cisco Learning Credits'],
      ['Idioma', 'Inglês'],
      ['Número de questões', 'Não informado pela Cisco'],
      ['Resultado', 'Aprovado ou reprovado, disponível online em até 48 horas'],
      ['Pré-requisitos', 'Nenhum'],
      ['Validade', '3 anos'],
      ['Agendamento', 'Pearson VUE, parceira da Cisco que aplica o exame'],
    ],
    avisoFicha:
      '<strong>Mudança de versão.</strong> Segundo a Cisco, a versão 1.1 do exame pode ser feita até <strong>2 de fevereiro de 2027</strong>. A partir de <strong>3 de fevereiro de 2027</strong> passa a valer a versão 2.0, com tópicos revistos. Este plano segue a versão 1.1.',
    fontes: [
      ['Página do exame 200-301 CCNA', 'https://www.cisco.com/site/us/en/learn/training-certifications/exams/ccna.html'],
      ['Página da certificação CCNA', 'https://www.cisco.com/site/us/en/learn/training-certifications/certifications/enterprise/ccna/index.html'],
    ],
    fonteDominios: ['Tópicos oficiais do exame 200-301 CCNA v1.1', 'https://learningnetwork.cisco.com/s/ccna-v1-1-exam-topics'],
    dominios: [
      { nome: 'Network Fundamentals', peso: '20%', foco: 'Fundamentos de redes, IPv4, subnetting e IPv6', prioridade: 'Alta', semanas: [1, 2, 3] },
      { nome: 'Network Access', peso: '20%', foco: 'Switching, VLANs e trunk, inter-VLAN routing, EtherChannel, STP, wireless, CDP e LLDP', prioridade: 'Alta', semanas: [4, 5, 6, 7, 13] },
      { nome: 'IP Connectivity', peso: '25%', foco: 'Roteamento estático e OSPFv2 single-area', prioridade: 'Muito alta', semanas: [9, 10] },
      { nome: 'IP Services', peso: '10%', foco: 'DHCP, DNS, NAT/PAT, NTP, Syslog, SNMP, QoS, backup de configuração e SSH', prioridade: 'Média', semanas: [11, 12, 13] },
      { nome: 'Security Fundamentals', peso: '15%', foco: 'Segurança de camada 2, senhas, SSH, ACLs e VPNs', prioridade: 'Alta', semanas: [8, 14] },
      { nome: 'Automation and Programmability', peso: '10%', foco: 'SDN, APIs REST, JSON, Ansible e Terraform', prioridade: 'Média', semanas: [15] },
    ],
    revisao: 'A semana 16 revisa todos os domínios.',
    fases: [
      { nome: 'Fundamentos de redes', semanas: [1, 2, 3] },
      { nome: 'Switching e camada 2', semanas: [4, 5, 6, 7, 8] },
      { nome: 'Roteamento', semanas: [9, 10] },
      { nome: 'Serviços IP, wireless e gerenciamento', semanas: [11, 12, 13] },
      { nome: 'Segurança e automação', semanas: [14, 15] },
      { nome: 'Revisão final', semanas: [16] },
    ],
  },

  'ccna-cybersecurity': {
    partes: [
      ['objetivo', 'netacad', '@ficha'],
      ['@dominios'],
      ['estrategia', 'rotina', 'ferramentas'],
      ['semanas', '@semanas'],
      ['@praticas', 'labs', 'labs-wireshark'],
      ['checklist', 'prontidao', '@cronograma'],
      ['exame', 'referencias'],
    ],
    secaoDominios: 'dominios',
    secaoCronograma: 'cronograma',
    ficha: [
      ['Exame', '200-201 CCNACBR v1.2'],
      ['Nome oficial', 'Understanding Cisco Cybersecurity Operations Fundamentals'],
      ['Duração', '120 minutos'],
      ['Preço', 'US$ 300 ou Cisco Learning Credits'],
      ['Idioma', 'Inglês'],
      ['Número de questões', 'Não informado pela Cisco'],
      ['Resultado', 'Aprovado ou reprovado, disponível online em até 48 horas'],
      ['Certificação obtida', 'CCNA Cybersecurity (o exame também vale para recertificação)'],
    ],
    fontes: [
      ['Página do exame 200-201 CCNACBR', 'https://www.cisco.com/site/us/en/learn/training-certifications/exams/ccnacbr.html'],
      ['CCNA Cybersecurity: exames e treinamento', 'https://www.cisco.com/site/us/en/learn/training-certifications/certifications/cybersecurity/ccna-cybersecurity/exams-and-training.html'],
    ],
    fonteDominios: ['Tópicos oficiais do exame 200-201 CCNACBR', 'https://learningnetwork.cisco.com/s/ccnacbr-exam-topics'],
    dominios: [
      { nome: 'Security Concepts', foco: 'CIA, risco, ameaças, vulnerabilidades, malware, criptografia, identidade e controles.', peso: '20%', prioridade: 'Alta', semanas: [1, 2] },
      { nome: 'Security Monitoring', foco: 'Logs, SIEM, alertas, eventos, incidentes, IoC, falso positivo e falso negativo.', peso: '25%', prioridade: 'Muito alta', semanas: [3] },
      { nome: 'Host-Based Analysis', foco: 'Processos, serviços, autenticação, arquivos suspeitos, persistência e evidências em endpoint.', peso: '20%', prioridade: 'Muito alta', semanas: [4] },
      { nome: 'Network Intrusion Analysis', foco: 'PCAP, NetFlow, TCP/IP, portas, protocolos, IDS, assinaturas e padrões de ataque.', peso: '20%', prioridade: 'Muito alta', semanas: [5] },
      { nome: 'Security Policies and Procedures', foco: 'Resposta a incidentes, escalonamento, severidade, cadeia de custódia, relatórios e conformidade.', peso: '15%', prioridade: 'Alta', semanas: [6] },
    ],
    revisao: 'As semanas 7 e 8 revisam todos os domínios.',
    fases: [
      { nome: 'Fundamentos', semanas: [1, 2] },
      { nome: 'Monitoramento e análise', semanas: [3, 4, 5] },
      { nome: 'Políticas e resposta', semanas: [6] },
      { nome: 'Revisão e simulados', semanas: [7, 8] },
    ],
  },

  ccst: {
    partes: [
      ['objetivo', '@ficha'],
      ['@dominios'],
      ['estrategia', 'rotina', 'ferramentas'],
      ['semanas', '@semanas'],
      ['@praticas'],
      ['checklist', 'prontidao', '@cronograma'],
      ['exame', 'referencias'],
    ],
    secaoDominios: 'dominios',
    secaoCronograma: 'cronograma',
    ficha: [
      ['Exame', '100-160 CCST Cybersecurity'],
      ['Nome oficial', 'Cisco Certified Support Technician Cybersecurity'],
      ['Duração', '50 minutos'],
      ['Preço', 'US$ 125'],
      ['Idiomas', 'Inglês, árabe, chinês, espanhol, francês, japonês e português'],
      ['Número de questões', 'Não informado pela Cisco'],
    ],
    fontes: [['Página do exame 100-160 CCST Cybersecurity', 'https://www.cisco.com/site/us/en/learn/training-certifications/exams/ccst-cybersecurity.html']],
    fonteDominios: ['Tópicos oficiais do exame 100-160 CCST Cybersecurity', 'https://learningnetwork.cisco.com/s/ccst-cybersecurity-exam-topics'],
    semPeso: 'A Cisco lista os cinco domínios do exame, mas não divulga o peso de cada um.',
    dominios: [
      { nome: 'Essential Security Principles', foco: 'CIA, ameaças, vulnerabilidades, risco, controles e conceitos básicos', prioridade: 'Alta', semanas: [1] },
      { nome: 'Basic Network Security Concepts', foco: 'Firewall, IDS/IPS, VPN, segmentação, portas, protocolos e tráfego', prioridade: 'Muito alta', semanas: [2] },
      { nome: 'Endpoint Security Concepts', foco: 'Antivírus, EDR, hardening, patching, backup e proteção de dispositivos', prioridade: 'Alta', semanas: [3] },
      { nome: 'Vulnerability Assessment and Risk Management', foco: 'CVE, CVSS, scanner, exposição, probabilidade, impacto e tratamento de risco', prioridade: 'Alta', semanas: [4] },
      { nome: 'Incident Handling', foco: 'Eventos, incidentes, logs, escalonamento, contenção, erradicação e recuperação', prioridade: 'Muito alta', semanas: [5] },
    ],
    revisao: 'A semana 6 revisa todos os domínios.',
    fases: [
      { nome: 'Princípios e redes', semanas: [1, 2] },
      { nome: 'Endpoints e risco', semanas: [3, 4] },
      { nome: 'Incidentes', semanas: [5] },
      { nome: 'Revisão final', semanas: [6] },
    ],
  },
};
