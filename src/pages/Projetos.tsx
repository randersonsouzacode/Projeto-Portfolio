import css from '../styles/pages/projetos.css?inline';
import { perfil } from '../data/perfil';
import { projetos } from '../data/projetos';
import type { Projeto } from '../data/types';
import { usePageStyle } from '../hooks/usePageStyle';
import { doisDigitos } from '../utils/formatar';

function CardProjeto({ projeto, numero }: { projeto: Projeto; numero: number }) {
  return (
    <article className={`project-card${projeto.destaque ? ' project-card-featured' : ''} reveal`}>
      <div className="project-image">
        <img src={projeto.imagem} alt={`Prévia do projeto ${projeto.titulo}`} loading="lazy" />
        <span className="image-index">{doisDigitos(numero)}</span>
        <span className="image-type">{projeto.tipo}</span>
      </div>

      <div className="project-content">
        <div className="project-meta">
          <span className="project-category">{projeto.categoria}</span>
          {projeto.status && (
            <span className="project-status">
              <span></span> {projeto.status}
            </span>
          )}
        </div>

        <h3>{projeto.titulo}</h3>
        <p>{projeto.descricao}</p>

        <div className="technologies" aria-label="Tecnologias utilizadas">
          {projeto.tecnologias.map((tecnologia) => (
            <span key={tecnologia}>{tecnologia}</span>
          ))}
        </div>

        <div className="project-buttons">
          {projeto.linkDemo && (
            <a href={projeto.linkDemo} target="_blank" rel="noopener noreferrer" className="btn-project">
              Ver projeto <span aria-hidden="true">↗</span>
            </a>
          )}
          {projeto.linkCodigo &&
            (projeto.linkDemo ? (
              <a href={projeto.linkCodigo} target="_blank" rel="noopener noreferrer" className="btn-github">
                Código-fonte
              </a>
            ) : (
              <a href={projeto.linkCodigo} target="_blank" rel="noopener noreferrer" className="btn-project">
                Ver no GitHub <span aria-hidden="true">↗</span>
              </a>
            ))}
        </div>
      </div>
    </article>
  );
}

export default function Projetos() {
  usePageStyle(css, 'projetos');
  const total = doisDigitos(projetos.length);

  return (
    <main className="page projects-page">
      <section className="container">
        {/* INTRODUÇÃO */}
        <header className="projects-intro reveal">
          <div className="projects-intro-copy">
            <p className="page-kicker">
              <span className="kicker-dot" aria-hidden="true"></span>
              Projetos &amp; experiências
            </p>

            <h1>
              Ideias transformadas em <span>projetos.</span>
            </h1>

            <p className="page-lead">
              Uma seleção de projetos que desenvolvi na minha jornada na tecnologia, com foco em
              aplicativos mobile, interfaces responsivas e integração com banco de dados.
            </p>

            <div className="intro-actions">
              <a className="btn-primary" href="#projects-grid">
                Explorar projetos <span aria-hidden="true">↓</span>
              </a>
              <a className="btn-secondary" href={perfil.links.github} target="_blank" rel="noopener noreferrer">
                Meu GitHub <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>

          <aside className="projects-overview" aria-label="Resumo dos projetos">
            <div className="overview-top">
              <span className="overview-indicator" aria-hidden="true"></span>
              <span>PAINEL DE PROJETOS</span>
              <span className="overview-status">ATIVO</span>
            </div>

            <div className="overview-number">
              <strong>{total}</strong>
              <span>
                projetos
                <br />
                apresentados
              </span>
            </div>

            <div className="overview-divider"></div>

            <div className="overview-detail">
              <span className="detail-icon" aria-hidden="true">⌘</span>
              <div>
                <strong>Desenvolvimento Mobile</strong>
                <span>Apps com React Native e Expo</span>
              </div>
            </div>

            <div className="overview-detail">
              <span className="detail-icon detail-icon-purple" aria-hidden="true">✳</span>
              <div>
                <strong>Aprendizado contínuo</strong>
                <span>Projetos independentes e prática</span>
              </div>
            </div>
          </aside>
        </header>

        {/* LISTA */}
        <section className="projects-section" aria-labelledby="projects-heading">
          <div className="projects-section-heading reveal">
            <div>
              <p className="section-eyebrow">// PORTFÓLIO</p>
              <h2 id="projects-heading">
                Projetos em destaque<span>.</span>
              </h2>
              <p>Conheça os aplicativos e sistemas que estou desenvolvendo.</p>
            </div>

            <div className="project-count" aria-label={`${projetos.length} projetos no total`}>
              <span>TOTAL</span>
              <strong>{total}</strong>
            </div>
          </div>

          <div className="projects-grid" id="projects-grid">
            {projetos.map((projeto, indice) => (
              <CardProjeto key={projeto.id} projeto={projeto} numero={indice + 1} />
            ))}
          </div>
        </section>

        {/* CTA FINAL */}
        <section className="projects-cta reveal" aria-label="Contato e mais projetos">
          <div className="cta-mark" aria-hidden="true">
            &lt;/&gt;
          </div>
          <div className="cta-copy">
            <p className="section-eyebrow">// PRÓXIMO PASSO</p>
            <h2>
              Vamos construir algo <span>incrível?</span>
            </h2>
            <p>Estou sempre aprendendo, desenvolvendo novas ideias e aprimorando minhas habilidades.</p>
          </div>
          <a className="btn-primary" href={perfil.links.github} target="_blank" rel="noopener noreferrer">
            Explorar GitHub <span aria-hidden="true">↗</span>
          </a>
        </section>
      </section>
    </main>
  );
}
