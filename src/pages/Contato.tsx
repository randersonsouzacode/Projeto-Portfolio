import css from '../styles/pages/contato.css?inline';
import { githubUsuario, perfil } from '../data/perfil';
import { usePageStyle } from '../hooks/usePageStyle';

interface Canal {
  simbolo: string;
  rotulo: string;
  titulo: string;
  texto: string;
  detalhe: string;
  link: string;
  externo: boolean;
}

export default function Contato() {
  usePageStyle(css, 'contato');

  const linkedinUsuario = perfil.links.linkedin.split('/').filter(Boolean).pop() ?? '';

  const canais: Canal[] = [
    {
      simbolo: 'GH',
      rotulo: 'CÓDIGO & PROJETOS',
      titulo: 'GitHub',
      texto: 'Confira meus repositórios e projetos.',
      detalhe: githubUsuario,
      link: perfil.links.github,
      externo: true,
    },
    {
      simbolo: 'in',
      rotulo: 'CARREIRA & NETWORKING',
      titulo: 'LinkedIn',
      texto: 'Vamos nos conectar profissionalmente.',
      detalhe: linkedinUsuario,
      link: perfil.links.linkedin,
      externo: true,
    },
    {
      simbolo: '@',
      rotulo: 'MENSAGENS DIRETAS',
      titulo: 'E-mail',
      texto: 'Envie sua ideia ou oportunidade.',
      detalhe: perfil.links.email,
      link: `mailto:${perfil.links.email}`,
      externo: false,
    },
  ];

  return (
    <main className="page contact-page">
      <section className="container contact-container">
        <header className="contact-intro reveal">
          <div className="contact-intro-copy">
            <p className="page-kicker">
              <span className="kicker-dot" aria-hidden="true"></span>
              CONTATO &amp; OPORTUNIDADES
            </p>

            <h1>
              Vamos construir algo <span>juntos.</span>
            </h1>

            <p className="contact-lead">
              Estou aberto a oportunidades como desenvolvedor mobile júnior, estágio, suporte e
              infraestrutura de TI, além de projetos freelance. Se você tem uma vaga ou uma ideia,
              vamos conversar.
            </p>
          </div>

          <aside className="contact-highlight" aria-label="Disponibilidade para contato">
            <div className="contact-highlight-top">
              <span className="contact-highlight-icon" aria-hidden="true">DEV</span>
              <span className="contact-highlight-status">
                <span className="contact-status-dot" aria-hidden="true"></span>
                Aberto a oportunidades
              </span>
            </div>

            <p className="contact-highlight-label">PRÓXIMO PASSO</p>
            <h2>Uma boa ideia começa com uma conversa.</h2>
            <p>Entre em contato para falar sobre oportunidades, projetos ou colaboração.</p>

            <a className="contact-highlight-link" href={`mailto:${perfil.links.email}`}>
              Falar por e-mail <span aria-hidden="true">↗</span>
            </a>
          </aside>
        </header>

        <section className="contact-channels" aria-labelledby="contact-channels-title">
          <div className="contact-section-heading">
            <div>
              <p className="contact-section-kicker">ME ENCONTRE ONLINE</p>
              <h2 id="contact-channels-title">Escolha seu canal de contato.</h2>
            </div>
            <p>Acesse meus projetos, acompanhe minha trajetória ou envie uma mensagem diretamente.</p>
          </div>

          <div className="contact-grid">
            {canais.map((canal) => (
              <a
                key={canal.titulo}
                className="contact-card"
                href={canal.link}
                {...(canal.externo ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              >
                <div className="contact-card-top">
                  <span className="contact-card-symbol" aria-hidden="true">
                    {canal.simbolo}
                  </span>
                  <span className="contact-card-arrow" aria-hidden="true">
                    ↗
                  </span>
                </div>
                <div className="contact-card-copy">
                  <span className="contact-card-label">{canal.rotulo}</span>
                  <h3>{canal.titulo}</h3>
                  <p>{canal.texto}</p>
                  <span className="contact-card-detail">{canal.detalhe}</span>
                </div>
              </a>
            ))}
          </div>
        </section>
      </section>
    </main>
  );
}
