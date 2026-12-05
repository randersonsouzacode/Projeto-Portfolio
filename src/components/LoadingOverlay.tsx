import { useEffect, useState } from 'react';

/** Tela de carregamento que aparece só na primeira abertura do site */
export default function LoadingOverlay() {
  const [saindo, setSaindo] = useState(false);
  const [removido, setRemovido] = useState(false);

  useEffect(() => {
    const esconder = window.setTimeout(() => setSaindo(true), 700);
    const remover = window.setTimeout(() => setRemovido(true), 1400);
    return () => {
      window.clearTimeout(esconder);
      window.clearTimeout(remover);
    };
  }, []);

  if (removido) return null;

  return (
    <div id="loading-overlay" className={saindo ? 'fade-out' : undefined}>
      <div className="loader">
        <div className="loader-bar"></div>
        <p>carregando</p>
      </div>
    </div>
  );
}
