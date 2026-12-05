// tipos usados em todo o portifólio
// Cada arquivo da pasta data/ segue um destes formatos.


export interface perfil {
    nome: string;
    nomeCurto: string;
    cargo: string;

    /**palavras qye aparecem "Digitando" na pagina inicial */
    cargosDigitados: string [];
    cidade: string;
    resumo: string;
    avatar: string;
    foto: string;
    /**caminho do curriculo em PDF dentro de public/ */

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
    /**Texto curto usado nos cards da página inicial */
    descricaoCurta: string;
    tecnologias: string[];
    imagem: string;
    status?: StatusProjeto;
    linkDemo?: string;
    linkCodigo?: string;
    /**Aparece na pagina inicial e com destaque na pagina projetos */
    destaque: boolean;
}


export interface ItemTimeline {
    periodo: string;
    tag: string;
    titulo: string;
    local: string;
    descricao: string;
    rodape?: string;
    tecnologias?: string[];
}

export interface SecaoTimeline {
    id: string;
    numero: string;
    titulo: string;
    destaque: string;
    decricao: string;
    itens: ItemTimeline[];
}

export type NivelSkill = 'experiencia' | 'utilizo' | 'estudando';

export interface Skill {
    nome: string;
    descricao: string;
    categoria: string;
    nivel: NivelSkill;
    /**Classe do Devicon (devicon.dev). Se não existir use o emoji. */
    icone?: string;
    emoji?: string;
}


export interface Certificado {
    id: string;
    nome: string;
    emissor: string;
    data: string;
    /**imagem em public/img/certificados (opcional) */
    imagem?: string;
    /**PDF em public/doc/certificados (opcional) */
    pdf?: string;
}
