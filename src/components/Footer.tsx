import { perfil } from '../data/perfil';

export default function Footer() {
  const ano = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="social-links">
          <p>
            &copy; {ano} {perfil.nome}. Todos os direitos reservados.
          </p>
          <a href={perfil.links.linkedin} target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
          <a href={perfil.links.github} target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
          <a href={perfil.links.instagram} target="_blank" rel="noopener noreferrer">
            Instagram
          </a>
        </div>
      </div>
    </footer>
  );
}
