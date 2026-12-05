import { useEffect, useMemo, useState } from 'react';
import css from '../styles/pages/certificados.css?inline';
import { certificados } from '../data/certificados';
import { perfil } from '../data/perfil';
import type { Certificado } from '../data/types';
import { usePageStyle } from '../hooks/usePageStyle';
import { doisDigitos } from '../utils/formatar';

const TODOS = 'Todos';

function CardCertificado({
  certificado,
  aoVisualizar,
}: {
  certificado: Certificado;
  aoVisualizar: (certificado: Certificado) => void;
}) {
  const [imagemQuebrada, setImagemQuebrada] = useState(false);
  const temImagem = Boolean(certificado.imagem) && !imagemQuebrada;

  return (
    <article className="cert-card">
      <div className="cert-preview">
        {temImagem ? (
          <img
            src={certificado.imagem}
            alt={`Pré-visualização: ${certificado.nome}`}
            onError={() => setImagemQuebrada(true)}
          />
        ) : (
          <div className="cert-preview-fallback">{certificado.emissor}</div>
        )}
      </div>

      <div className="cert-body">
        <h3>{certificado.nome}</h3>
        <p className="cert-issuer">{certificado.emissor}</p>
        <p className="cert-date">{certificado.data || 'Data não informada'}</p>

        <div className="cert-actions">
          {temImagem && (
            <button className="btn btn-secondary cert-view" type="button" onClick={() => aoVisualizar(certificado)}>
              Visualizar
            </button>
          )}
          {certificado.pdf && (
            <a className="btn btn-primary" href={certificado.pdf} download>
              Baixar PDF
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export default function Certificados() {
  usePageStyle(css, 'certificados');

  const [filtro, setFiltro] = useState(TODOS);
  const [aberto, setAberto] = useState<Certificado | null>(null);

  const emissores = useMemo(
    () => [TODOS, ...new Set(certificados.map((certificado) => certificado.emissor))],
    [],
  );

  const lista =
    filtro === TODOS ? certificados : certificados.filter((certificado) => certificado.emissor === filtro);

  // fecha a imagem ampliada com Esc
  useEffect(() => {
    if (!aberto) return;
    const aoTeclar = (evento: KeyboardEvent) => {
      if (evento.key === 'Escape') setAberto(null);
    };
    document.addEventListener('keydown', aoTeclar);
    return () => document.removeEventListener('keydown', aoTeclar);
  }, [aberto]);

  return (
    <>
      <main className="page certificates-page">
        <section className="container">
          {/* INTRODUÇÃO */}
          <header className="certificates-intro reveal">
            <div className="certificates-intro-copy">
              <p className="page-kicker">
                <span className="kicker-dot" aria-hidden="true"></span>
                Formação &amp; aprendizado
              </p>

              <h1>
                Conhecimento que vira <span>prática.</span>
              </h1>

              <p className="page-lead">
                Certificados e cursos que fazem parte da minha jornada na tecnologia, reunindo
                aprendizados que venho desenvolvendo ao longo da minha formação.
              </p>

              <div className="certificates-actions">
                <a className="cert-btn cert-btn-primary" href="#certificados">
                  Explorar certificados <span aria-hidden="true">↓</span>
                </a>
                <a
                  className="cert-btn cert-btn-secondary"
                  href={perfil.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Meu GitHub <span aria-hidden="true">↗</span>
                </a>
              </div>
            </div>

            <aside className="certificates-overview" aria-label="Resumo dos certificados">
              <div className="overview-top">
                <span className="overview-indicator" aria-hidden="true"></span>
                <span>PAINEL DE APRENDIZADO</span>
                <span className="overview-status">ATIVO</span>
              </div>

              <div className="overview-number">
                <strong>{doisDigitos(certificados.length)}</strong>
                <span>
                  jornada de
                  <br />
                  aprendizado contínuo
                </span>
              </div>

              <div className="overview-divider"></div>

              <div className="overview-detail">
                <span className="detail-icon" aria-hidden="true">⌘</span>
                <div>
                  <strong>Desenvolvimento e infraestrutura</strong>
                  <span>Mobile, engenharia de software e nuvem</span>
                </div>
              </div>

              <div className="overview-detail">
                <span className="detail-icon detail-icon-purple" aria-hidden="true">✳</span>
                <div>
                  <strong>Aprendizado contínuo</strong>
                  <span>Cursos, prática e evolução profissional</span>
                </div>
              </div>
            </aside>
          </header>

          {/* LISTA */}
          <section className="certificates-section" id="certificados" aria-labelledby="certificates-heading">
            <div className="certificates-section-heading reveal">
              <div>
                <p className="section-eyebrow">// FORMAÇÃO</p>
                <h2 id="certificates-heading">
                  Meus certificados<span>.</span>
                </h2>
                <p>Consulte os certificados, veja as imagens ampliadas ou baixe os documentos em PDF.</p>
              </div>

              <div className="certificates-label">
                <span className="certificates-label-dot" aria-hidden="true"></span>
                <span>Certificados</span>
              </div>
            </div>

            <div id="cert-toolbar" className="cert-toolbar reveal" aria-label="Filtros de certificados">
              {emissores.map((emissor) => (
                <button
                  key={emissor}
                  type="button"
                  className={`cert-filter${emissor === filtro ? ' is-active' : ''}`}
                  onClick={() => setFiltro(emissor)}
                >
                  {emissor}
                </button>
              ))}
            </div>

            <div id="cert-grid" className="cert-grid" aria-live="polite">
              {lista.length === 0 ? (
                <p className="cert-empty">Nenhum certificado nesta categoria ainda.</p>
              ) : (
                lista.map((certificado) => (
                  <CardCertificado key={certificado.id} certificado={certificado} aoVisualizar={setAberto} />
                ))
              )}
            </div>
          </section>
        </section>
      </main>

      {/* Imagem ampliada */}
      <div
        className={`cert-modal${aberto ? ' is-open' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label="Certificado"
        onClick={(evento) => {
          if (evento.target === evento.currentTarget) setAberto(null);
        }}
      >
        <div className="cert-modal-dialog">
          <button className="cert-modal-close" type="button" aria-label="Fechar" onClick={() => setAberto(null)}>
            ×
          </button>
          {aberto?.imagem && <img src={aberto.imagem} alt={aberto.nome} />}
        </div>
      </div>
    </>
  );
}
