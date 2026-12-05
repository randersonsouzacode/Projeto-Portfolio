import css from '../styles/pages/carreira.css?inline';
import { carreira } from '../data/carreira';
import { usePageStyle } from '../hooks/usePageStyle';
import { doisDigitos } from '../utils/formatar';

export default function Carreira() {
  usePageStyle(css, 'carreira');

  return (
    <main className="page trajectory-page">
      <div className="container">
        {/* INTRODUÇÃO */}
        <header className="page-intro reveal">
          <span className="page-kicker">
            <span className="kicker-dot" aria-hidden="true"></span>
            Minha carreira
          </span>
          <h1>
            Trajetória<span>.</span>
          </h1>
          <p className="page-lead">
            Minha jornada na tecnologia: projetos desenvolvidos, formação e experiências
            profissionais.
          </p>
        </header>

        {carreira.map((secao) => (
          <section key={secao.id} className="trajectory-section" aria-labelledby={`${secao.id}-title`}>
            <header className="section-heading reveal">
              <span className="section-number">{secao.numero}</span>
              <h2 id={`${secao.id}-title`}>
                {secao.titulo} <span>{secao.destaque}</span>
              </h2>
              <p>{secao.descricao}</p>
            </header>

            <div className="timeline">
              {secao.itens.map((item, indice) => (
                <article key={item.titulo} className="timeline-item reveal">
                  <div className="timeline-date">
                    <span className="timeline-dot"></span>
                    <span>{item.periodo}</span>
                  </div>

                  <div className="timeline-content">
                    <div className="timeline-card-top">
                      <span className="timeline-tag">{item.tag}</span>
                      <span className="timeline-index">{doisDigitos(indice + 1)}</span>
                    </div>

                    <h3>{item.titulo}</h3>
                    <p className="company">{item.local}</p>

                    {item.descricao.map((paragrafo) => (
                      <p key={paragrafo} className="timeline-description">
                        {paragrafo}
                      </p>
                    ))}

                    {item.tecnologias && (
                      <div className="technology-list">
                        {item.tecnologias.map((tecnologia) => (
                          <span key={tecnologia}>{tecnologia}</span>
                        ))}
                      </div>
                    )}

                    {item.rodape && (
                      <div className="timeline-footer">
                        <span className="status-dot"></span>
                        <span>{item.rodape}</span>
                      </div>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </section>
        ))}

        {/* ENCERRAMENTO */}
        <footer className="trajectory-end reveal">
          <span className="end-indicator"></span>
          <p>Em constante evolução, um projeto de cada vez.</p>
        </footer>
      </div>
    </main>
  );
}
