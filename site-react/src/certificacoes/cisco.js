// Planos Cisco (CCNA, CCNA Cybersecurity e CCST): estrutura didática comum em 7 partes.
// Os dados de ficha e de domínios vêm somente das páginas oficiais da Cisco (consulta em CONSULTA).
// partes: ids das seções de conteudo/<chave>.html, na ordem; itens com @ são gerados pelo componente:
//   @ficha (ficha do exame), @dominios (tabela de domínios), @semanas (todas as semanas),
//   @praticas (resumo das práticas) e @cronograma (cronograma resumido, calculado das semanas).

// Data padrão da consulta; um plano pode ter a sua no campo consulta.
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
      ['@dominios', 'o-que-muda-na-v2', 'mapa-dos-topicos-oficiais'],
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
    consulta: '02/01/2027',
    ficha: [
      ['Exame', '200-301 CCNA v2.0'],
      ['Primeiro dia de prova', '3 de fevereiro de 2027'],
      ['Nome oficial', 'Implementing and Administering Cisco Solutions'],
      ['Duração', '120 minutos'],
      ['Preço', 'US$ 300 ou Cisco Learning Credits'],
      ['Idiomas', 'Inglês e japonês'],
      ['Número de questões', 'Não informado pela Cisco'],
      ['Tipos de questão', 'Vários, entre eles questões práticas, múltipla escolha e arrastar e soltar'],
      ['Resultado', 'Aprovado ou reprovado, disponível online em até 48 horas'],
      ['Pré-requisitos', 'Nenhum'],
      ['Validade', '3 anos'],
      ['Agendamento', 'Pearson VUE, parceira da Cisco que aplica o exame'],
    ],
    avisoFicha:
      '<strong>Mudança de versão.</strong> Segundo a Cisco, a versão 1.1 pode ser feita até <strong>2 de fevereiro de 2027</strong> e a versão 2.0 vale a partir de <strong>3 de fevereiro de 2027</strong>. Este plano segue a versão 2.0. Veja <a href="#o-que-muda-na-v2">o que muda da v1.1 para a v2.0</a>.',
    fontes: [
      ['Página do exame 200-301 CCNA', 'https://www.cisco.com/site/us/en/learn/training-certifications/exams/ccna.html'],
      ['Página da certificação CCNA', 'https://www.cisco.com/site/us/en/learn/training-certifications/certifications/enterprise/ccna/index.html'],
    ],
    fonteDominios: ['Tópicos oficiais do exame 200-301 CCNA v2.0', 'https://learningnetwork.cisco.com/s/ccna-v2-exam-topics'],
    dominios: [
      { nome: 'Network Infrastructure and Connectivity', peso: '25%', foco: 'Cabos e interfaces, IPv4, IPv6, Wi-Fi, virtualização, clientes e DHCPv4', prioridade: 'Muito alta', semanas: [1, 2, 3, 8, 12] },
      { nome: 'Switching and Network Access', peso: '25%', foco: 'Portas de borda, trunks, SVI, EtherChannel, CDP e LLDP, diagnóstico e Rapid PVST+', prioridade: 'Muito alta', semanas: [4, 5, 6, 7] },
      { nome: 'IP Routing', peso: '20%', foco: 'Tabela de roteamento, rotas estáticas, OSPFv2, OSPFv3, HSRP e VRRP', prioridade: 'Alta', semanas: [9, 10, 11] },
      { nome: 'Network Services and Security', peso: '20%', foco: 'AAA, SFTP e SCP, NAT/PAT, DNS, IPsec, ACLs e segurança de camada 2', prioridade: 'Alta', semanas: [12, 13, 14] },
      { nome: 'AI, and Network Operations and Management', peso: '10%', foco: 'IA agêntica, prompts, modelos de gerência, SNMP, Ansible e syslog', prioridade: 'Média', semanas: [15] },
    ],
    revisao: 'A semana 16 revisa todos os domínios.',
    fases: [
      { nome: 'Fundamentos e endereçamento', semanas: [1, 2, 3] },
      { nome: 'Switching e acesso', semanas: [4, 5, 6, 7, 8] },
      { nome: 'Roteamento', semanas: [9, 10, 11] },
      { nome: 'Serviços e segurança', semanas: [12, 13, 14] },
      { nome: 'IA e operação', semanas: [15] },
      { nome: 'Revisão final', semanas: [16] },
    ],
  },

  'ccna-cybersecurity': {
    partes: [
      ['objetivo', 'netacad', '@ficha'],
      ['@dominios', 'mapa-dos-topicos-oficiais'],
      ['estrategia', 'rotina', 'ferramentas'],
      ['semanas', '@semanas'],
      ['@praticas', 'labs'],
      ['checklist', 'prontidao', '@cronograma'],
      ['exame', 'referencias'],
    ],
    secaoDominios: 'dominios',
    secaoCronograma: 'cronograma',
    consulta: '02/01/2027',
    ficha: [
      ['Exame', '200-201 CCNACBR v1.2'],
      ['Nome oficial', 'Understanding Cisco Cybersecurity Operations Fundamentals'],
      ['Duração', '120 minutos'],
      ['Preço', 'US$ 300 ou Cisco Learning Credits'],
      ['Idioma', 'Inglês'],
      ['Número de questões', 'Não informado pela Cisco'],
      ['Tipos de questão', 'Vários, entre eles questões práticas, múltipla escolha e arrastar e soltar'],
      ['Resultado', 'Aprovado ou reprovado, disponível online em até 48 horas'],
      ['Pré-requisitos', 'Nenhum'],
      ['Validade', '3 anos'],
      ['Certificação obtida', 'CCNA Cybersecurity (o exame também vale para recertificação)'],
    ],
    fontes: [
      ['Página do exame 200-201 CCNACBR', 'https://www.cisco.com/site/us/en/learn/training-certifications/exams/ccnacbr.html'],
      ['CCNA Cybersecurity: exames e treinamento', 'https://www.cisco.com/site/us/en/learn/training-certifications/certifications/cybersecurity/ccna-cybersecurity/exams-and-training.html'],
    ],
    fonteDominios: ['Tópicos oficiais do exame 200-201 CCNACBR', 'https://learningnetwork.cisco.com/s/ccnacbr-exam-topics'],
    dominios: [
      { nome: 'Security Concepts', peso: '20%', foco: 'CIA, risco, defesa em profundidade, controle de acesso, CVSS, visibilidade e detecção', prioridade: 'Alta', semanas: [1, 2, 3, 8] },
      { nome: 'Security Monitoring', peso: '25%', foco: 'Fontes de dados, visibilidade, ataques de rede, web e endpoint, evasão, PKI e TLS', prioridade: 'Muito alta', semanas: [1, 3, 4, 5] },
      { nome: 'Host-Based Analysis', peso: '20%', foco: 'Windows, Linux, proteção do host, atribuição, tipos de evidência, logs e sandbox', prioridade: 'Muito alta', semanas: [6] },
      { nome: 'Network Intrusion Analysis', peso: '20%', foco: 'PCAP, cabeçalhos, extração de arquivos, alertas, NetFlow e expressões regulares', prioridade: 'Muito alta', semanas: [7, 8] },
      { nome: 'Security Policies and Procedures', peso: '15%', foco: 'NIST SP 800-61 e 800-86, perfis, dados protegidos, Kill Chain, Modelo Diamante e métricas', prioridade: 'Alta', semanas: [2, 5, 9] },
    ],
    revisao: 'A semana 10 revisa todos os domínios.',
    fases: [
      { nome: 'Fundamentos', semanas: [1, 2] },
      { nome: 'Monitoramento e ataques', semanas: [3, 4, 5] },
      { nome: 'Análise em host e rede', semanas: [6, 7, 8] },
      { nome: 'Políticas e resposta', semanas: [9] },
      { nome: 'Revisão e simulados', semanas: [10] },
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
