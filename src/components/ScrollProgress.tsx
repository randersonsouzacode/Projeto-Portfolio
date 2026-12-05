import { useEffect, useRef } from 'react';

/** Barra fina no topo que enche conforme a página é rolada */
export default function ScrollProgress() {
  const barraRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let agendado = false;

    const atualizar = () => {
      const maximo = document.documentElement.scrollHeight - window.innerHeight;
      const progresso = maximo > 0 ? window.scrollY / maximo : 0;
      if (barraRef.current) barraRef.current.style.transform = `scaleX(${progresso})`;
      agendado = false;
    };

    const aoRolar = () => {
      if (agendado) return;
      agendado = true;
      requestAnimationFrame(atualizar);
    };

    atualizar();
    window.addEventListener('scroll', aoRolar, { passive: true });
    window.addEventListener('resize', atualizar);
    return () => {
      window.removeEventListener('scroll', aoRolar);
      window.removeEventListener('resize', atualizar);
    };
  }, []);

  return <div ref={barraRef} className="scroll-progress" />;
}
