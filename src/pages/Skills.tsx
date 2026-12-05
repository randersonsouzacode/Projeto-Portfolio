import css from '../styles/pages/skills.css?inline';
import { gruposSkill, skills, skillsPorNivel } from '../data/skills';
import type { Skill } from '../data/types';
import { usePageStyle } from '../hooks/usePageStyle';
import { doisDigitos } from '../utils/formatar';

function IconeSkill({ skill, semCor = false }: { skill: Skill; semCor?: boolean }) {
  if (skill.icone) {
    const classe = semCor ? skill.icone.replace(' colored', '') : skill.icone;
    return <i className={classe}></i>;
  }
  return <span aria-hidden="true">{skill.emoji ?? '•'}</span>;
}

export default function Skills() {
  usePageStyle(css, 'skills');

  const totalConhecidas = skills.filter((skill) => skill.nivel !== 'estudando').length;
  const totalEstudando = skills.length - totalConhecidas;

  return (
    <main className="page skills-page">
      <section className="skills-section">
        {/* Cabeçalho */}
        <header className="skills-header reveal">
          <span className="page-kicker">
            <span className="kicker-dot"></span>
            INFRA &amp; DESENVOLVIMENTO
          </span>

          <h1>
            Tecnologias que uso para criar <span>soluções digitais.</span>
          </h1>

          <p className="skills-description">
            Conheça as tecnologias da minha experiência em infraestrutura, as que utilizo nos meus
            projetos e as ferramentas que estou estudando para evoluir como desenvolvedor.
          </p>

          <div className="skills-stats">
            <div className="skills-stat">
              <span className="stat-icon known-icon">
                <p className="stat-label">👑</p>
              </span>
              <div className="stat-content">
                <strong>{doisDigitos(totalConhecidas)} tecnologias</strong>
                <span>Já utilizo</span>
              </div>
            </div>

            <div className="skills-stat">
              <span className="stat-icon learning-icon">
                <p className="stat-label">📚</p>
              </span>
              <div className="stat-content">
                <strong>{doisDigitos(totalEstudando)} tecnologias</strong>
                <span>Em aprendizado</span>
              </div>
            </div>
          </div>
        </header>

        {gruposSkill.map((grupo) => {
          const lista = skillsPorNivel(grupo.nivel);
          if (lista.length === 0) return null;

          return (
            <section key={grupo.nivel} className="skills-group reveal">
              <div className="skills-group-header">
                <div className="group-heading">
                  <span className={`group-indicator ${grupo.estilo}-indicator`}></span>
                  <div>
                    <h2>{grupo.titulo}</h2>
                    <p>{grupo.descricao}</p>
                  </div>
                </div>
                <span className="group-count">{doisDigitos(lista.length)} SKILLS</span>
              </div>

              <div className="skills-grid">
                {lista.map((skill) => (
                  <article key={skill.nome} className={`skill-card skill-${grupo.estilo}`}>
                    <div className="skill-card-top">
                      <div className="skill-logo">
                        <IconeSkill skill={skill} />
                      </div>
                      <span className="skill-status">{grupo.status}</span>
                    </div>

                    <h3>{skill.nome}</h3>
                    <p>{skill.descricao}</p>

                    <div className="skill-card-footer">
                      <span className="skill-category">{skill.categoria}</span>
                      <IconeSkill skill={skill} semCor />
                    </div>
                  </article>
                ))}
              </div>
            </section>
          );
        })}

        {/* Encerramento */}
        <div className="skills-note reveal">
          <span className="skills-note-icon">
            <i className="devicon-git-plain"></i>
          </span>
          <p>
            <strong>Sempre evoluindo.</strong> Cada projeto é uma oportunidade de aprender, praticar e
            melhorar minhas habilidades como desenvolvedor.
          </p>
        </div>
      </section>
    </main>
  );
}
