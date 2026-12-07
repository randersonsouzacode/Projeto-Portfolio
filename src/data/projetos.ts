import type { Projeto } from './types';

// Para adicionar um projeto: coloque o print em public/img/projetos/
// e inclua um objeto novo nesta lista.
export const projetos: Projeto[] = [
  {
    id: 'eventflow',
    titulo: 'EventFlow',
    categoria: 'App mobile',
    tipo: 'Eventos locais',
    descricaoCurta:
      'App para descobrir eventos da cidade com busca, filtros, mapa e cadastro de eventos.',
    descricao:
      'Aplicativo de eventos locais com busca, filtros por data, preço e categoria, mapa interativo com localização, cadastro de eventos com imagem, favoritos, "como chegar", salvar na agenda e compartilhamento. Começou na graduação em ADS e está sendo evoluído para nível profissional.',
    tecnologias: ['React Native', 'Expo', 'TypeScript', 'Supabase'],
    imagem: '/img/projetos/eventflow.jpg',
    status: 'Em evolução',
    linkCodigo: 'https://github.com/randersonsouzacode/App-EventFlow',
    destaque: true,
  },
  {
    id: 'sobrou',
    titulo: 'Sobrou',
    categoria: 'App mobile',
    tipo: 'Controle financeiro',
    descricaoCurta:
      'App de controle de despesas que mostra quanto sobrou do mês, com dados salvos no próprio celular.',
    descricao:
      'Aplicativo de controle de despesas para iOS e Android. Mostra o saldo do mês, as despesas por categoria e um relatório, com dados salvos no próprio aparelho. Projeto criado para praticar arquitetura, navegação com Expo Router e gerenciamento de estado.',
    tecnologias: ['React Native', 'Expo Router', 'TypeScript', 'Nativewind', 'Zustand'],
    imagem: '/img/projetos/sobrou.svg',
    status: 'Em desenvolvimento',
    linkCodigo: 'https://github.com/randersonsouzacode/sobrou-app-mobile',
    destaque: true,
  },
  {
    id: 'portfolio',
    titulo: 'Portfólio pessoal',
    categoria: 'Projeto pessoal',
    tipo: 'Portfólio',
    descricaoCurta:
      'Este site: portfólio multipágina com rotas, componentes e dados tipados.',
    descricao:
      'Portfólio multipágina com navegação entre rotas, componentes reutilizáveis, dados tipados em TypeScript, terminal interativo, filtros de certificados e animações de entrada.',
    tecnologias: ['React', 'TypeScript', 'Vite', 'React Router'],
    imagem: '/img/projetos/portfolio.svg',
    status: 'Publicado',
    // ✏️ REVISE: coloque o link do site publicado e do repositório
    linkCodigo: 'https://github.com/randersonsouzacode',
    destaque: true,
  },
];

export const projetosEmDestaque = projetos.filter((projeto) => projeto.destaque);
