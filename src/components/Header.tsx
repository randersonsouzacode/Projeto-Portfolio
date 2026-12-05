import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { perfil } from '../data/perfil';

interface ItemMenu {
  rota: string;
  rotulo: string;
}

const itensMenu: ItemMenu[] = [
  { rota: '/', rotulo: 'Início' },
  { rota: '/sobre', rotulo: 'Sobre' },
  { rota: '/carreira', rotulo: 'Carreira' },
  { rota: '/projetos', rotulo: 'Projetos' },
  { rota: '/skills', rotulo: 'Skills' },
  { rota: '/certificados', rotulo: 'Certificados' },
  { rota: '/contato', rotulo: 'Contato' },
];

export default function Header() {
  const [menuAberto, setMenuAberto] = useState(false);
  const [rolou, setRolou] = useState(false);
  const { pathname } = useLocation();
  const navRef = useRef<HTMLElement>(null);
  const botaoRef = useRef<HTMLButtonElement>(null);

  // fecha o menu ao trocar de página
  useEffect(() => {
    setMenuAberto(false);
  }, [pathname]);

  // sombra no menu depois de rolar a página
  useEffect(() => {
    const aoRolar = () => setRolou(window.scrollY > 20);
    aoRolar();
    window.addEventListener('scroll', aoRolar, { passive: true });
    return () => window.removeEventListener('scroll', aoRolar);
  }, []);

  // fecha com Esc ou clicando fora
  useEffect(() => {
    if (!menuAberto) return;

    const aoTeclar = (evento: KeyboardEvent) => {
      if (evento.key === 'Escape') setMenuAberto(false);
    };
    const aoClicar = (evento: MouseEvent) => {
      const alvo = evento.target as Node;
      if (!navRef.current?.contains(alvo) && !botaoRef.current?.contains(alvo)) {
        setMenuAberto(false);
      }
    };

    document.addEventListener('keydown', aoTeclar);
    document.addEventListener('click', aoClicar);
    return () => {
      document.removeEventListener('keydown', aoTeclar);
      document.removeEventListener('click', aoClicar);
    };
  }, [menuAberto]);

  return (
    <header className={`site-header${rolou ? ' is-scrolled' : ''}`}>
      <div className="container nav-shell">
        <Link className="brand" to="/">
          <span className="brand-mark">
            <img src={perfil.avatar} alt={perfil.nome} />
          </span>
          <span className="brand-name">
            {perfil.nome}
            <span>.dev</span>
          </span>
        </Link>

        <nav ref={navRef} className={`site-nav${menuAberto ? ' is-open' : ''}`}>
          {itensMenu.map((item) => (
            <NavLink
              key={item.rota}
              to={item.rota}
              end={item.rota === '/'}
              className={({ isActive }) => (isActive ? 'is-active' : undefined)}
            >
              {item.rotulo}
            </NavLink>
          ))}
        </nav>

        <button
          ref={botaoRef}
          className={`nav-toggle${menuAberto ? ' is-open' : ''}`}
          type="button"
          aria-label={menuAberto ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={menuAberto}
          onClick={() => setMenuAberto((aberto) => !aberto)}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </header>
  );
}
