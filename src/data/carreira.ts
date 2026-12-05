import type { SecaoTimeline } from './types';

// ✏️ REVISE as datas da Justiça Federal e o que mais quiser ajustar.
export const carreira: SecaoTimeline[] = [
  {
    id: 'projetos',
    numero: '01 / PROJETOS',
    titulo: 'Projetos em',
    destaque: 'tecnologia.',
    descricao:
      'Projetos independentes que mostram minha evolução no desenvolvimento mobile e web.',
    itens: [
      {
        periodo: '2026',
        tag: 'Mobile',
        titulo: 'Desenvolvedor Mobile — EventFlow',
        local: 'Projeto independente · App de eventos locais',
        descricao: [
          'Aplicativo de eventos com busca, filtros por data, preço e categoria, mapa com localização do usuário, cadastro de eventos com upload de imagem, favoritos e compartilhamento. Integração com banco de dados e autenticação pelo Supabase.',
        ],
        rodape: 'Em evolução',
      },
      {
        periodo: '2026',
        tag: 'Mobile',
        titulo: 'Desenvolvedor Mobile — Sobrou',
        local: 'Projeto independente · Controle de despesas',
        descricao: [
          'App de controle financeiro pessoal com navegação em abas pelo Expo Router, estilização com Nativewind e gerenciamento de estado com Zustand.',
        ],
        rodape: 'Em desenvolvimento',
      },
    ],
  },
  {
    id: 'formacao',
    numero: '02 / APRENDIZADO',
    titulo: 'Formação e',
    destaque: 'estudos.',
    descricao: 'Formação acadêmica e aprendizado contínuo em tecnologia.',
    itens: [
      {
        periodo: '2026 — em andamento',
        tag: 'Estudos contínuos',
        titulo: 'Desenvolvimento Mobile e certificação Azure',
        local: 'Autodidata',
        descricao: [
          'Estudo diário de lógica de programação, TypeScript, React Native, Git e inglês técnico. Preparação para a certificação Microsoft Azure AZ-900.',
        ],
        tecnologias: ['TypeScript', 'React Native', 'Expo', 'Node.js', 'Git', 'Azure'],
      },
      {
        periodo: '2026',
        tag: 'Curso',
        titulo: 'Nano Course de Engenharia de Software',
        local: 'FIAP · 100 horas',
        descricao: [
          'Fundamentos de engenharia de software, modelagem e boas práticas no ciclo de desenvolvimento.',
        ],
        rodape: 'Concluído',
      },
      {
        periodo: '2026',
        tag: 'Pós-graduação Lato Sensu',
        titulo: 'Três especializações: Dados, IA e Segurança',
        local: 'Faculdade Líbano · 720 horas cada',
        descricao: [
          'Ciência de Dados e Inteligência Artificial; Business Intelligence, Big Data e Analytics; e Segurança da Informação. Concluídas em agosto de 2026.',
        ],
        tecnologias: ['Ciência de Dados', 'IA', 'BI', 'Big Data', 'Segurança da Informação'],
        rodape: 'Concluídas',
      },
      {
        periodo: 'Graduação',
        tag: 'Formação acadêmica',
        titulo: 'Análise e Desenvolvimento de Sistemas (ADS)',
        local: 'Graduação tecnológica',
        descricao: [
          'Base em lógica de programação, desenvolvimento de software, bancos de dados e engenharia de sistemas. O EventFlow nasceu como projeto da graduação.',
        ],
        rodape: 'Concluída',
      },
      {
        periodo: 'Técnico',
        tag: 'Formação técnica',
        titulo: 'Técnico em Redes de Computadores',
        local: 'SENAI',
        descricao: ['Formação em redes, cabeamento, configuração de equipamentos e serviços de rede.'],
        rodape: 'Concluído',
      },
    ],
  },
  {
    id: 'experiencia',
    numero: '03 / EXPERIÊNCIA',
    titulo: 'Experiência',
    destaque: 'profissional.',
    descricao:
      'Anos de suporte e infraestrutura que me deram visão de usuário, resolução de problemas e trabalho sob pressão.',
    itens: [
      {
        periodo: 'Até 2026',
        tag: 'Suporte e infraestrutura',
        titulo: 'Suporte Técnico N1/N2',
        local: 'Zoom Tech · Justiça Federal',
        descricao: [
          'Suporte técnico a usuários em ambiente corporativo, atuando nos níveis N1 e N2: atendimento de chamados, Active Directory, Windows Server, Microsoft 365, redes e manutenção de estações.',
        ],
        rodape: 'Experiência profissional',
      },
      {
        periodo: '2016 — 2022',
        tag: 'Infraestrutura',
        titulo: 'Técnico de Informática',
        local: 'Hospital das Clínicas · Porto Velho',
        descricao: [
          'Começou como assistente e passou a técnico de informática. Suporte a usuários e equipamentos em ambiente hospitalar e participação na implantação do sistema hospitalar MV.',
        ],
        rodape: 'Experiência profissional',
      },
    ],
  },
];
