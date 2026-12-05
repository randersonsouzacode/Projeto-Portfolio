<h1 align="center">Randerson Souza — Portfólio</h1>

Portfólio pessoal de **Randerson Souza**, desenvolvedor mobile em formação (React Native e TypeScript) com mais de 6 anos em suporte e infraestrutura de TI.

## Tecnologias

- **React 19** + **TypeScript**
- **Vite** (servidor de desenvolvimento e build)
- **React Router** (navegação entre as 7 páginas)
- CSS puro, organizado em variáveis (`root.css`), base (`global.css`) e um arquivo por página

## Páginas

| Rota | Arquivo | O que mostra |
|---|---|---|
| `/` | `pages/Home.tsx` | Apresentação, projetos em destaque e terminal interativo |
| `/sobre` | `pages/Sobre.tsx` | Quem sou e foco profissional |
| `/carreira` | `pages/Carreira.tsx` | Linha do tempo: projetos, formação e experiência |
| `/projetos` | `pages/Projetos.tsx` | Todos os projetos |
| `/skills` | `pages/Skills.tsx` | Infraestrutura, tecnologias que uso e que estou estudando |
| `/certificados` | `pages/Certificados.tsx` | Certificados com filtro, imagem ampliada e PDF |
| `/contato` | `pages/Contato.tsx` | GitHub, LinkedIn e e-mail |

## Como rodar

Precisa ter o **Node.js** instalado.

```bash
npm install
npm run dev
```

Abra o endereço que aparecer no terminal (normalmente `http://localhost:5173`).

## Onde editar o conteúdo

Todo o conteúdo fica em `src/data/`. Não precisa mexer nas páginas para trocar textos.

| Arquivo | O que tem |
|---|---|
| `perfil.ts` | Nome, cidade, resumo, foto, currículo e links (**revise LinkedIn e e-mail**) |
| `projetos.ts` | Lista de projetos |
| `carreira.ts` | Linha do tempo da página Carreira |
| `skills.ts` | Tecnologias e grupos |
| `certificados.ts` | Certificados |
| `types.ts` | Os tipos (interfaces) que todos os arquivos acima seguem |

Se você esquecer um campo obrigatório ou escrever um valor errado, o TypeScript avisa no VS Code. É para isso que os tipos servem.

### Trocar imagens

- **Sua foto:** coloque em `public/img/` (ex.: `foto.jpg`) e mude `avatar` e `foto` em `perfil.ts` para `'/img/foto.jpg'`.
- **Prints dos projetos:** coloque em `public/img/projetos/` e mude o campo `imagem` do projeto.
- **Certificados:** imagem em `public/img/certificados/` e PDF em `public/docs/certificados/`.
- **Currículo:** PDF em `public/docs/` e o caminho no campo `curriculo` de `perfil.ts`.

### Adicionar um projeto

Em `src/data/projetos.ts`, copie um objeto da lista e altere os campos. Com `destaque: true`, ele também aparece na página inicial.

## Publicar (grátis)

**Vercel** (recomendado):
1. Suba o projeto para um repositório no GitHub.
2. Entre em vercel.com com sua conta do GitHub e clique em **Add New → Project**.
3. Escolha o repositório e clique em **Deploy**. A Vercel detecta o Vite sozinha.

O arquivo `vercel.json` já está configurado para as rotas funcionarem ao recarregar a página. Para a **Netlify**, o arquivo `public/_redirects` faz o mesmo papel.

## Estrutura

```text
├── index.html
├── public/              imagens, PDFs e arquivos estáticos
├── src/
│   ├── main.tsx         ponto de entrada
│   ├── App.tsx          rotas
│   ├── components/      Header, Footer, Layout, Terminal...
│   ├── data/            conteúdo do portfólio (edite aqui)
│   ├── hooks/           lógica reutilizável (animações, CSS por página)
│   ├── pages/           uma página por arquivo
│   ├── styles/          CSS global e de cada página
│   └── utils/           funções auxiliares
├── vercel.json
└── package.json
```

## Créditos

Layout e estilos inspirados no portfólio de [Bruno Henrique (IBrunooDev)](https://github.com/IBrunooDev/Projeto-Portfolio), reescrito em React com TypeScript.
