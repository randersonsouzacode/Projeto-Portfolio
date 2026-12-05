import type { Perfil } from './types';

export const perfil: Perfil = {
  nome: 'Randerson Souza',
  nomeCurto: 'Randerson',
  cargo: 'Desenvolvedor Mobile em formação',
  cargosDigitados: ['Mobile', 'React Native', 'TypeScript', 'Expo'],
  cidade: 'Porto Velho, RO',
  resumo:
    'Mais de 6 anos em suporte e infraestrutura de TI, agora construindo apps mobile com React Native e TypeScript.',
  avatar: '/img/avatar.jpg',
  foto: '/img/foto.jpg',
  // ✏️ Coloque o PDF em public/docs/ e escreva o caminho aqui,
  // por exemplo '/docs/curriculo-randerson.pdf'. Vazio = botão escondido.
  curriculo: '',
  links: {
    github: 'https://github.com/randersonsouzacode',
    linkedin: 'https://www.linkedin.com/in/randerson-souza-129a30232/',
    instagram: 'https://www.instagram.com/randerson.developer/',
    email: 'randerson.devcode@gmail.com',
  },
};

/** Usuário do GitHub sem o endereço completo, para mostrar nos cards */
export const githubUsuario = perfil.links.github.split('/').filter(Boolean).pop() ?? '';
