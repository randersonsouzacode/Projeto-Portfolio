import type { Certificado } from './types';

// Para adicionar um certificado:
// 1. Coloque a imagem (JPG/PNG) em public/img/certificados/
// 2. Coloque o PDF em public/docs/certificados/
// 3. Inclua um objeto nesta lista. Imagem e PDF são opcionais.
// Os mais recentes ficam primeiro.
export const certificados: Certificado[] = [


   {
    id: 'Centro Universitario Uninorte',
    nome: 'Analise e Desenvolvimento de Sistemas',
    emissor: 'Uninorte',
    data: 'Dez/2025',
    imagem: '/img/certificados/analise-e-desenvolvimento.jpg',
    pdf: '/docs/certificados/analise-e-desenvolvimento.pdf',
  },

  {
    id: 'fiap-engenharia-software',
    nome: 'Nano Course de Engenharia de Software (100h)',
    emissor: 'FIAP',
    data: 'Nov/2026',
    imagem: '/img/certificados/fiap-engenharia-software.jpg',
    pdf: '/docs/certificados/fiap-engenharia-software.pdf',
  },
  {
    id: 'libano-pos-ciencia-dados-ia',
    nome: 'Pós-graduação em Ciência de Dados e Inteligência Artificial (720h)',
    emissor: 'Faculdade Líbano',
    data: 'Ago/2026',
    imagem: '/img/certificados/libano-pos-ciencia-dados-ia.jpg',
    pdf: '/docs/certificados/libano-pos-ciencia-dados-ia.pdf',
  },
  {
    id: 'libano-pos-bi-big-data-analytics',
    nome: 'Pós-graduação em Business Intelligence, Big Data e Analytics (720h)',
    emissor: 'Faculdade Líbano',
    data: 'Ago/2026',
    imagem: '/img/certificados/libano-pos-bi-big-data-analytics.jpg',
    pdf: '/docs/certificados/libano-pos-bi-big-data-analytics.pdf',
  },
  {
    id: 'libano-pos-seguranca-informacao',
    nome: 'Pós-graduação em Segurança da Informação (720h)',
    emissor: 'Faculdade Líbano',
    data: 'Ago/2026',
    imagem: '/img/certificados/libano-pos-seguranca-informacao.jpg',
    pdf: '/docs/certificados/libano-pos-seguranca-informacao.pdf',
  },
  {
    id: 'kasolution-az900',
    nome: 'Introdução à Infraestrutura de Nuvem (AZ-900) — Microsoft Official Course (8h)',
    emissor: 'Ka Solution',
    data: 'Mar/2026',
    imagem: '/img/certificados/kasolution-az900-infraestrutura-nuvem.jpg',
    pdf: '/docs/certificados/kasolution-az900-infraestrutura-nuvem.pdf',
  },
  {
    id: 'kasolution-gestao-governanca',
    nome: 'Gestão e Governança na Prática: COBIT, ITIL, Scrum e PMBOK (4h)',
    emissor: 'Ka Solution',
    data: 'Jun/2025',
    imagem: '/img/certificados/kasolution-gestao-governanca.jpg',
    pdf: '/docs/certificados/kasolution-gestao-governanca.pdf',
  },
  {
    id: 'udemy-windows-10',
    nome: 'Windows 10 Completo para Profissionais de TI (6,5h)',
    emissor: 'Udemy',
    data: 'Jun/2025',
    imagem: '/img/certificados/udemy-windows-10-profissionais-ti.jpg',
    pdf: '/docs/certificados/udemy-windows-10-profissionais-ti.pdf',
  },
  {
    id: 'alfahelix-python',
    nome: 'Introdução ao Python (2h)',
    emissor: 'Alfahelix',
    data: 'Fev/2024',
    imagem: '/img/certificados/alfahelix-introducao-python.jpg',
    pdf: '/docs/certificados/alfahelix-introducao-python.pdf',
  },
  {
    id: 'udemy-banco-de-dados-sql',
    nome: 'Banco de Dados e SQL, sem mistérios (58,5h)',
    emissor: 'Udemy',
    data: 'Jun/2023',
    imagem: '/img/certificados/udemy-banco-de-dados-sql.jpg',
    pdf: '/docs/certificados/udemy-banco-de-dados-sql.pdf',
  },

 
  
];
