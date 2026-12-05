import type { NivelSkill, Skill } from './types';

// Ícones: https://devicon.dev (copie a classe, ex.: "devicon-react-original colored")
export const skills: Skill[] = [
  // ===== Experiência profissional (infra) =====
  {
    nome: 'Windows Server',
    descricao: 'Administração de servidores e serviços em ambiente corporativo.',
    categoria: 'Infraestrutura',
    nivel: 'experiencia',
    icone: 'devicon-windows8-original colored',
  },
  {
    nome: 'Active Directory',
    descricao: 'Gestão de usuários, grupos, permissões e políticas.',
    categoria: 'Infraestrutura',
    nivel: 'experiencia',
    emoji: '🗂️',
  },
  {
    nome: 'Redes',
    descricao: 'Configuração e diagnóstico de redes e conectividade.',
    categoria: 'Infraestrutura',
    nivel: 'experiencia',
    emoji: '🌐',
  },
  {
    nome: 'Microsoft 365',
    descricao: 'Suporte a e-mail, Teams, OneDrive e contas de usuários.',
    categoria: 'Produtividade',
    nivel: 'experiencia',
    emoji: '📧',
  },

  // ===== Uso nos meus projetos =====
  {
    nome: 'TypeScript',
    descricao: 'Tipagem e organização do código nos meus apps.',
    categoria: 'Linguagem',
    nivel: 'utilizo',
    icone: 'devicon-typescript-plain colored',
  },
  {
    nome: 'JavaScript',
    descricao: 'Lógica de programação e base do ecossistema React.',
    categoria: 'Linguagem',
    nivel: 'utilizo',
    icone: 'devicon-javascript-plain colored',
  },
  {
    nome: 'React Native',
    descricao: 'Criação de apps para Android e iOS com componentes.',
    categoria: 'Mobile',
    nivel: 'utilizo',
    icone: 'devicon-react-original colored',
  },
  {
    nome: 'Expo',
    descricao: 'Ambiente de desenvolvimento e navegação com Expo Router.',
    categoria: 'Mobile',
    nivel: 'utilizo',
    emoji: '📱',
  },
  {
    nome: 'Supabase',
    descricao: 'Banco de dados, autenticação e armazenamento de imagens.',
    categoria: 'Back-end',
    nivel: 'utilizo',
    icone: 'devicon-supabase-plain colored',
  },
  {
    nome: 'Git e GitHub',
    descricao: 'Versionamento, branches e pull requests.',
    categoria: 'Versionamento',
    nivel: 'utilizo',
    icone: 'devicon-git-plain colored',
  },

  // ===== Estudando =====
  {
    nome: 'Node.js',
    descricao: 'Back-end com TypeScript e criação de APIs.',
    categoria: 'Back-end',
    nivel: 'estudando',
    icone: 'devicon-nodejs-plain colored',
  },
  {
    nome: 'React',
    descricao: 'Interfaces web com componentes, como este portfólio.',
    categoria: 'Biblioteca',
    nivel: 'estudando',
    icone: 'devicon-react-original colored',
  },
  {
    nome: 'Tailwind / Nativewind',
    descricao: 'Estilização com classes utilitárias na web e no mobile.',
    categoria: 'Estilização',
    nivel: 'estudando',
    icone: 'devicon-tailwindcss-original colored',
  },
  {
    nome: 'Jest',
    descricao: 'Testes automatizados de funções e componentes.',
    categoria: 'Testes',
    nivel: 'estudando',
    icone: 'devicon-jest-plain colored',
  },
  {
    nome: 'Microsoft Azure',
    descricao: 'Fundamentos de nuvem, rumo à certificação AZ-900.',
    categoria: 'Nuvem',
    nivel: 'estudando',
    icone: 'devicon-azure-plain colored',
  },
];

export interface GrupoSkill {
  nivel: NivelSkill;
  titulo: string;
  descricao: string;
  status: string;
  /** Classes do CSS original: "known" (verde) ou "learning" (roxo) */
  estilo: 'known' | 'learning';
}

export const gruposSkill: GrupoSkill[] = [
  {
    nivel: 'experiencia',
    titulo: 'Experiência profissional',
    descricao: 'Tecnologias do meu dia a dia em suporte e infraestrutura.',
    status: 'Experiência',
    estilo: 'known',
  },
  {
    nivel: 'utilizo',
    titulo: 'Minha base de desenvolvimento',
    descricao: 'Tecnologias que já utilizo nos meus projetos.',
    status: 'Já utilizo',
    estilo: 'known',
  },
  {
    nivel: 'estudando',
    titulo: 'Em evolução',
    descricao: 'Tecnologias que estou estudando e explorando.',
    status: 'Estudando',
    estilo: 'learning',
  },
];

export const skillsPorNivel = (nivel: NivelSkill): Skill[] =>
  skills.filter((skill) => skill.nivel === nivel);
