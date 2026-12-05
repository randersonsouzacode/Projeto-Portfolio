// Tipos usados em todo o portfólio.
// Cada arquivo da pasta data/ segue um destes formatos.

export interface Perfil {
  nome: string;
  nomeCurto: string;
  cargo: string;
  /** Palavras que aparecem "digitando" na página inicial */
  cargosDigitados: string[];
  cidade: string;
  resumo: string;
  avatar: string;
  foto: string;
  /** Caminho do currículo em PDF dentro de public/ (deixe vazio para esconder o botão) */
  curriculo: string;
  links: {
    github: string;
    linkedin: string;
    instagram: string;
    email: string;
  };
}

export type StatusProjeto = 'Publicado' | 'Em desenvolvimento' | 'Em evolução' | 'Projeto independente';

export interface Projeto {
  id: string;
  titulo: string;
  categoria: string;
  tipo: string;
  descricao: string;
  /** Texto curto usado nos cards da página inicial */
  descricaoCurta: string;
  tecnologias: string[];
  imagem: string;
  status?: StatusProjeto;
  linkDemo?: string;
  linkCodigo?: string;
  /** Aparece na página inicial e com destaque na página Projetos */
  destaque: boolean;
}

export interface ItemTimeline {
  periodo: string;
  tag: string;
  titulo: string;
  local: string;
  descricao: string[];
  rodape?: string;
  tecnologias?: string[];
}

export interface SecaoTimeline {
  id: string;
  numero: string;
  titulo: string;
  destaque: string;
  descricao: string;
  itens: ItemTimeline[];
}

export type NivelSkill = 'experiencia' | 'utilizo' | 'estudando';

export interface Skill {
  nome: string;
  descricao: string;
  categoria: string;
  nivel: NivelSkill;
  /** Classe do Devicon (devicon.dev). Se não existir, use o emoji. */
  icone?: string;
  emoji?: string;
}

export interface Certificado {
  id: string;
  nome: string;
  emissor: string;
  data: string;
  /** Imagem em public/img/certificados (opcional) */
  imagem?: string;
  /** PDF em public/docs/certificados (opcional) */
  pdf?: string;
}
