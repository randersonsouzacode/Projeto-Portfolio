import css from '../styles/pages/sobre.css?inline';
import { perfil } from '../data/perfil';
import { usePageStyle } from '../hooks/usePageStyle';

export default function Sobre() {
  usePageStyle(css, 'sobre');

  return (
    <main className="page about-page">
      <section className="about-section">
        {/* Cabeçalho */}
        <header className="about-header reveal">
          <span className="page-kicker">
            <span className="kicker-dot"></span>
            SOBRE MIM
          </span>

          <h1>
            Conheça um pouco da minha <span>trajetória.</span>
          </h1>

          <p className="about-lead">
            Da infraestrutura ao desenvolvimento: meus objetivos e a forma como transformo
            experiência de suporte em aplicativos pensados para quem usa.
          </p>
        </header>

        {/* Conteúdo principal */}
        <div className="about-grid">
          {/* Foto de perfil */}
          <div className="about-visual reveal">
            <div className="about-image-frame">
              <img src={perfil.foto} alt={`Foto de ${perfil.nome}`} loading="lazy" />
              <div className="about-image-overlay"></div>
              <div className="about-image-caption">
                <span className="about-avatar-status"></span>
                <div>
                  <strong>{perfil.nome}</strong>
                  <span>{perfil.cargo}</span>
                </div>
              </div>
            </div>
            <div className="about-image-decoration"></div>
          </div>

          {/* Apresentação */}
          <div className="about-content reveal">
            <span className="about-content-label">
              <i className="devicon-github-original"></i>
              QUEM SOU EU
            </span>

            <h2>
              Transformando problemas em <span>soluções digitais.</span>
            </h2>

            <p>
              Sou {perfil.nome}, de {perfil.cidade}. Trabalho com tecnologia desde 2016: comecei
              como assistente no Hospital das Clínicas, virei técnico de informática, participei da
              implantação do sistema hospitalar MV e depois atuei no suporte N1 e N2 da Justiça
              Federal.
            </p>

            <p>
              Esses anos atendendo usuários me ensinaram a entender o problema antes de propor a
              solução. Hoje levo isso para o desenvolvimento mobile, criando apps com React Native,
              Expo e TypeScript, como o EventFlow e o Sobrou, com atenção à experiência de quem usa.
            </p>

            <p>
              Sou formado em Análise e Desenvolvimento de Sistemas, com pós-graduações em Ciência de
              Dados e IA, em BI e Big Data e em Segurança da Informação, além de formação técnica em
              Redes pelo SENAI. Busco uma oportunidade como
              desenvolvedor mobile júnior ou na área de infraestrutura, onde possa colaborar com uma
              equipe e continuar evoluindo.
            </p>

            {/* Informações */}
            <div className="about-info-grid">
              <div className="about-info-card">
                <span className="about-info-icon">
                  <p className="stat-label">📍</p>
                </span>
                <div className="about-info-text">
                  <span className="about-info-label">Localização</span>
                  <strong>{perfil.cidade}</strong>
                </div>
              </div>

              <div className="about-info-card">
                <span className="about-info-icon">
                  <p className="stat-label">💻</p>
                </span>
                <div className="about-info-text">
                  <span className="about-info-label">Foco profissional</span>
                  <strong>Desenvolvimento Mobile</strong>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
