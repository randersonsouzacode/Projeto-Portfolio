import { useEffect, useRef, type CSSProperties } from 'react';
import { Link } from 'react-router-dom';
import css from '../styles/pages/home.css?inline';
import Terminal from '../components/Terminal';
import { perfil } from '../data/perfil';
import { projetosEmDestaque } from '../data/projetos';
import { usePageStyle } from '../hooks/usePageStyle';
import { useTyped } from '../hooks/useTyped';
import { useCountUp } from '../hooks/useCountUp';
import { prefereMenosMovimento } from '../hooks/useReducedMotion';

export default function Home() {
  usePageStyle(css, 'inicio');
  const cargo = useTyped(perfil.cargosDigitados);
  const anosTI = useCountUp<HTMLElement>(6);
  const paginaRef = useRef<HTMLElement>(null);

  // parallax leve, brilho nos cards e inclinação 3D da foto
  useEffect(() => {
    const pagina = paginaRef.current;
    if (!pagina || prefereMenosMovimento()) return;

    const camadas = Array.from(pagina.querySelectorAll<HTMLElement>('[data-speed]'));
    let agendado = false;

    const parallax = () => {
      camadas.forEach((camada) => {
        const pai = camada.parentElement;
        if (!pai) return;
        const r = pai.getBoundingClientRect();
        if (r.bottom < -200 || r.top > window.innerHeight + 200) return;
        const centro = r.top + r.height / 2 - window.innerHeight / 2;
        const velocidade = parseFloat(camada.dataset.speed ?? '0');
        camada.style.transform = `translate3d(0,${(-centro * velocidade).toFixed(1)}px,0)`;
      });
      agendado = false;
    };
    const aoRolar = () => {
      if (agendado) return;
      agendado = true;
      requestAnimationFrame(parallax);
    };
    parallax();
    window.addEventListener('scroll', aoRolar, { passive: true });

    // brilho que segue o mouse nos cards
    const brilhos = Array.from(pagina.querySelectorAll<HTMLElement>('.card, .stat'));
    const moverBrilho = (evento: PointerEvent) => {
      const el = evento.currentTarget as HTMLElement;
      const r = el.getBoundingClientRect();
      el.style.setProperty('--mx', `${evento.clientX - r.left}px`);
      el.style.setProperty('--my', `${evento.clientY - r.top}px`);
    };
    brilhos.forEach((el) => el.addEventListener('pointermove', moverBrilho));

    // inclinação 3D da foto
    const caixa = pagina.querySelector<HTMLElement>('.portrait');
    const imagem = pagina.querySelector<HTMLElement>('.portrait .img');
    const inclinar = (evento: PointerEvent) => {
      if (!caixa || !imagem) return;
      const r = caixa.getBoundingClientRect();
      imagem.style.setProperty('--ry', `${((evento.clientX - r.left) / r.width - 0.5) * 12}deg`);
      imagem.style.setProperty('--rx', `${-((evento.clientY - r.top) / r.height - 0.5) * 12}deg`);
    };
    const endireitar = () => {
      imagem?.style.setProperty('--rx', '0deg');
      imagem?.style.setProperty('--ry', '0deg');
    };
    caixa?.addEventListener('pointermove', inclinar);
    caixa?.addEventListener('pointerleave', endireitar);

    return () => {
      window.removeEventListener('scroll', aoRolar);
      brilhos.forEach((el) => el.removeEventListener('pointermove', moverBrilho));
      caixa?.removeEventListener('pointermove', inclinar);
      caixa?.removeEventListener('pointerleave', endireitar);
    };
  }, []);

  return (
    <main ref={paginaRef}>
      {/* HERO */}
      <section className="pro-hero" id="inicio">
        <div className="orb orb-a px" data-speed="0.12"></div>
        <div className="orb orb-b px" data-speed="-0.08"></div>
        <div className="container">
          <div className="reveal">
            <span className="pill">
              <i></i>Aberto a oportunidades · {perfil.cidade}
            </span>
            <h1>
              Olá, eu sou <span className="grad">{perfil.nome}</span>
            </h1>
            <p className="role">
              Desenvolvedor <b>{cargo || ' '}</b>
            </p>
            <p className="lead">{perfil.resumo}</p>
            <div className="actions">
              <Link to="/projetos" className="btn btn-primary">
                Ver projetos <span aria-hidden="true">↗</span>
              </Link>
              {perfil.curriculo && (
                <a href={perfil.curriculo} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
                  Baixar currículo ↓
                </a>
              )}
              <Link to="/contato" className="btn btn-ghost">
                Falar comigo
              </Link>
            </div>
          </div>

          <div className="portrait reveal">
            <div className="px" data-speed="0.05">
              <div className="img">
                <img src={perfil.foto} alt={`Foto de ${perfil.nome}`} fetchPriority="high" />
              </div>
            </div>
            <span className="chip c1 px" data-speed="0.14">⚛️ React Native</span>
            <span className="chip c2 px" data-speed="-0.1">🔷 TypeScript</span>
            <span className="chip c3 px" data-speed="0.08">📱 Expo</span>
          </div>
        </div>
      </section>

      {/* NÚMEROS */}
      <section className="container stats" aria-label="Resumo">
        <div className="stat reveal" style={{ '--d': '0s' } as CSSProperties}>
          <strong ref={anosTI.ref}>{anosTI.valor}+</strong>
          <span>Anos em suporte e infraestrutura de TI</span>
        </div>
        <div className="stat reveal" style={{ '--d': '0.12s' } as CSSProperties}>
          <strong>React Native · Expo · TS</strong>
          <span>Desenvolvimento mobile</span>
        </div>
        <div className="stat reveal" style={{ '--d': '0.24s' } as CSSProperties}>
          <strong>Windows Server · AD · Redes</strong>
          <span>Base sólida em infraestrutura</span>
        </div>
      </section>

      {/* PROJETOS */}
      <section className="sec container" id="projetos">
        <div className="reveal">
          <span className="label">Projetos em destaque</span>
          <h2>
            Ideias colocadas em <span className="grad">prática.</span>
          </h2>
        </div>
        <div className="cards">
          {projetosEmDestaque.map((projeto, indice) => (
            <article
              key={projeto.id}
              className="card reveal"
              style={{ '--d': `${(indice % 3) * 0.12}s` } as CSSProperties}
            >
              <div className="m">
                <img src={projeto.imagem} alt={`Prévia do projeto ${projeto.titulo}`} loading="lazy" />
              </div>
              <div className="b">
                <small>{projeto.tipo.toUpperCase()}</small>
                <h3>{projeto.titulo}</h3>
                <p>{projeto.descricaoCurta}</p>
                <div className="tags">
                  {projeto.tecnologias.slice(0, 3).map((tecnologia) => (
                    <span key={tecnologia}>{tecnologia}</span>
                  ))}
                </div>
                {(projeto.linkDemo ?? projeto.linkCodigo) && (
                  <a
                    className="go"
                    href={projeto.linkDemo ?? projeto.linkCodigo}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {projeto.linkDemo ? 'Ver projeto ↗' : 'Ver código ↗'}
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
        <div className="more reveal">
          <Link to="/projetos" className="btn btn-secondary">
            Ver todos os projetos ↗
          </Link>
        </div>
      </section>

      {/* TERMINAL */}
      <section className="sec container">
        <div className="term-wrap">
          <div className="reveal">
            <span className="label">Extra</span>
            <h2>
              Explore pelo <span className="grad">terminal.</span>
            </h2>
            <p>
              Digite <code>help</code> para ver os comandos e navegar pelo portfólio.
            </p>
          </div>
          <Terminal />
        </div>
      </section>

      {/* CONTATO */}
      <section className="sec container" style={{ paddingTop: 0 }}>
        <div className="cta reveal">
          <span className="label">Vamos conversar?</span>
          <h2>
            Pronto para somar na <span className="grad">sua equipe.</span>
          </h2>
          <p>Estou disponível para vagas de desenvolvimento mobile júnior, estágio e suporte/infraestrutura.</p>
          <div className="actions">
            <Link to="/contato" className="btn btn-primary">
              Entrar em contato ↗
            </Link>
            <a href={perfil.links.linkedin} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
              LinkedIn
            </a>
            <a href={perfil.links.github} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
              GitHub
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
