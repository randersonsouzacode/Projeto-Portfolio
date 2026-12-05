import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';
import LoadingOverlay from './LoadingOverlay';
import ScrollProgress from './ScrollProgress';
import { useReveal } from '../hooks/useReveal';
import { prefereMenosMovimento } from '../hooks/useReducedMotion';

/** Estrutura comum a todas as páginas: menu, conteúdo e rodapé */
export default function Layout() {
  const { pathname } = useLocation();

  // volta ao topo ao trocar de página
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  // animação de entrada dos elementos ".reveal"
  useReveal(pathname);

  // luz de fundo que acompanha o mouse
  useEffect(() => {
    if (prefereMenosMovimento()) return;
    const aoMover = (evento: PointerEvent) => {
      document.body.style.setProperty('--cx', `${evento.clientX}px`);
      document.body.style.setProperty('--cy', `${evento.clientY}px`);
    };
    window.addEventListener('pointermove', aoMover, { passive: true });
    return () => window.removeEventListener('pointermove', aoMover);
  }, []);

  return (
    <>
      <LoadingOverlay />
      <ScrollProgress />
      <Header />
      <Outlet />
      <Footer />
    </>
  );
}
