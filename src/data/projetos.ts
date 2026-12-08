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
    status: 'Publicado',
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
    imagem: '/img/projetos/sobrou.jpg',
    status: 'Em desenvolvimento',
    linkCodigo: 'https://github.com/randersonsouzacode/sobrou-app-mobile',
    destaque: true,
  },
    {
    id: 'cinetech',
    titulo: 'CineTech',
    categoria: 'Aplicação web',
    tipo: 'Catálogo de filmes',
    descricaoCurta:
      'Catálogo de filmes com painel admin e API REST própria em PHP e MySQL.',
    descricao:
      'Sistema de catálogo de filmes com página pública e painel administrativo. A API REST em PHP, com PDO e MySQL, faz o CRUD de filmes e gêneros, recebe o upload das capas e serve os dados para o front-end, que consome a API com Fetch, permite buscar por título, filtrar por gênero e abrir trailers do YouTube.',
    tecnologias: ['PHP', 'MySQL', 'JavaScript', 'Bootstrap', 'API REST'],
    imagem: '/img/projetos/cinetech.jpg',
    status: 'Em desenvolvimento',
    linkCodigo: 'https://github.com/randersonsouzacode/CineTech',
    destaque: false,
  },
 
];

export const projetosEmDestaque = projetos.filter((projeto) => projeto.destaque);
