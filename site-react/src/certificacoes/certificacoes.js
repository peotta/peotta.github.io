// Planos de estudo para certificações (pasta certificacoes/).
// grupos: sumário lateral; cada item é o id de uma seção de conteudo/<chave>.html.
// rotulos: nome curto no sumário quando o título da seção é longo.
export const CERTIFICACOES = {
  ccna: {
    arquivo: 'certificacoes/ccna.html',
    nome: 'CCNA',
    brandSub: 'certificações / CCNA',
    eyebrow: 'Cisco CCNA 200-301 v1.1 • Plano de estudos',
    titulo: 'Preparação CCNA em 60 minutos por dia',
    lead: [
      'Roteiro progressivo de 16 semanas com teoria, laboratórios, revisão, questões, comandos Cisco IOS e simulado final, alinhado à rotina de estudo diária.',
    ],
    tags: ['16 semanas', '112 horas', 'Laboratórios semanais', 'Subnetting recorrente'],
    stats: [
      { rotulo: 'Certificação', valor: 'CCNA 200-301' },
      { rotulo: 'Carga diária', valor: '60 min' },
      { rotulo: 'Duração', valor: '16 semanas' },
      { rotulo: 'Foco', valor: 'Teoria + prática' },
    ],
    grupos: [
      {
        label: 'Plano',
        ids: [
          'plano-de-estudos-ccna-cisco-200-301',
          'objetivo-do-plano',
          'domínios-do-exame-ccna-200-301',
          'estratégia-geral-de-estudo',
          'organização-de-cada-sessão-de-60-minutos',
          'ferramentas-recomendadas',
        ],
      },
      { label: '16 semanas', id: 'plano-semanal-completo-16-semanas', semanas: true },
      {
        label: 'Reta final',
        ids: [
          'checklist-de-comandos-essenciais',
          'temas-prioritários-para-aprovação',
          'regra-de-estudo-para-subnetting',
          'critério-para-marcar-a-prova',
          'cronograma-resumido',
          'observações-finais',
        ],
      },
    ],
    rotulos: {
      'plano-de-estudos-ccna-cisco-200-301': 'Ficha do plano',
      'domínios-do-exame-ccna-200-301': 'Domínios do exame',
      'organização-de-cada-sessão-de-60-minutos': 'Sessão de 60 minutos',
    },
  },
  'ccna-cybersecurity': {
    arquivo: 'certificacoes/ccna-cybersecurity.html',
    nome: 'CCNA Cybersecurity',
    brandSub: 'certificações / CCNA Cybersecurity',
    eyebrow: 'Cisco CCNA Cybersecurity 200-201 CCNACBR • Plano de estudos',
    titulo: 'Preparação para CCNA Cybersecurity com foco em SOC',
    lead: [
      'Roteiro progressivo de 8 semanas para estudar fundamentos, monitoramento, análise em host, análise de intrusão em rede e procedimentos de resposta.',
      'A proposta combina teoria curta, revisão, laboratórios defensivos, análise de logs, leitura de PCAP e simulados.',
    ],
    tags: ['8 semanas', 'SOC', 'Wireshark', 'Logs', '200-201 CCNACBR'],
    stats: [
      { rotulo: 'Exame CCNACBR v1.2', valor: '200-201' },
      { rotulo: 'Duração oficial do exame', valor: '120 min' },
      { rotulo: 'Preço informado pela Cisco', valor: 'US$ 300' },
      { rotulo: 'Idioma informado pela Cisco', valor: 'Inglês' },
    ],
    grupos: [
      { label: 'Plano', ids: ['netacad', 'objetivo', 'dominios', 'estrategia', 'rotina', 'ferramentas', 'semanas'] },
      { label: 'Prática e prova', ids: ['labs', 'labs-wireshark', 'checklist', 'exame', 'referencias'] },
    ],
    rotulos: {
      netacad: 'Turma na NetAcad',
      objetivo: 'Objetivo do plano',
      semanas: 'Plano de 8 semanas',
      exame: 'Exame e agendamento',
      referencias: 'Referências',
    },
  },
  ccst: {
    arquivo: 'certificacoes/ccst.html',
    nome: 'CCST Cybersecurity',
    brandSub: 'certificações / CCST Cybersecurity',
    eyebrow: 'Cisco CCST Cybersecurity 100-160 • Plano de estudos',
    titulo: 'Preparação CCST Cybersecurity em 60 minutos por dia',
    lead: [
      'Roteiro progressivo de 6 semanas com teoria, revisão, laboratórios defensivos, vocabulário essencial, questões e simulado final para a certificação Cisco Certified Support Technician Cybersecurity.',
    ],
    tags: ['6 semanas', '42 horas', 'Labs defensivos', 'SOC nível 1'],
    stats: [
      { rotulo: 'Exame CCST Cybersecurity', valor: '100-160' },
      { rotulo: 'Duração oficial do exame', valor: '50 min' },
      { rotulo: 'Questões aproximadas, podendo variar', valor: '40-50' },
      { rotulo: 'Preço informado pela Cisco', valor: 'US$ 125' },
    ],
    grupos: [
      { label: 'Plano', ids: ['objetivo', 'dominios', 'estrategia', 'rotina', 'ferramentas', 'semanas'] },
      { label: 'Prova', ids: ['checklist', 'prontidao', 'exame', 'cronograma', 'referencias'] },
    ],
    rotulos: {
      objetivo: 'Objetivo do plano',
      dominios: 'Domínios do exame',
      rotina: 'Sessão de 60 minutos',
      semanas: 'Plano de 6 semanas',
      checklist: 'Checklist essencial',
      exame: 'Exame e agendamento',
      referencias: 'Referências',
    },
  },
  fortinet: {
    arquivo: 'certificacoes/fortinet.html',
    nome: 'Fortinet NSE',
    brandSub: 'certificações / Fortinet NSE',
    eyebrow: 'Redes • Cibersegurança • Fortinet',
    titulo: 'Guia de Estudos Fortinet NSE 1 a NSE 3',
    lead: [
      'Roteiro detalhado para iniciar a trilha Fortinet, entender a relação entre os antigos níveis NSE 1, NSE 2 e NSE 3 e as certificações atuais FCF e FCA, além de acessar cursos, certificações e cadastro de novo usuário.',
    ],
    tags: [],
    stats: [
      { rotulo: 'Fundamentos de cibersegurança', valor: 'FCF' },
      { rotulo: 'Operação básica com FortiGate', valor: 'FCA' },
      { rotulo: 'Da base ao especialista', valor: '5 níveis' },
      { rotulo: 'Certificações NSE atuais', valor: '11 cert.' },
    ],
    grupos: [
      { label: 'Trilha', ids: ['visao-geral', 'niveis', 'trilha', 'cadastro', 'badges'] },
      { label: 'Estudo', ids: ['topicos', 'custos', 'cronograma', 'links', 'checklist'] },
    ],
    rotulos: {
      niveis: 'Níveis da certificação',
      trilha: 'Trilha NSE 1 a NSE 3',
      cadastro: 'Cadastro no portal',
      badges: 'Badges',
      topicos: 'Tópicos cobrados',
      custos: 'Custos e acesso',
      cronograma: 'Plano de estudo',
    },
  },
};
