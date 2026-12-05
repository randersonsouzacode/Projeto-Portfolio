import { useEffect, useRef, useState } from 'react';
import { prefereMenosMovimento } from './useReducedMotion';

/** Conta de 0 até "fim" quando o elemento aparece na tela */
export function useCountUp<T extends HTMLElement>(fim: number) {
  const ref = useRef<T>(null);
  const [valor, setValor] = useState(0);

  useEffect(() => {
    const elemento = ref.current;
    if (!elemento) return;

    let frame = 0;
    const observador = new IntersectionObserver(([entrada]) => {
      if (!entrada.isIntersecting) return;
      observador.disconnect();

      if (prefereMenosMovimento()) {
        setValor(fim);
        return;
      }

      const inicio = performance.now();
      const animar = (agora: number) => {
        const progresso = Math.min((agora - inicio) / 1200, 1);
        setValor(Math.round(fim * (1 - Math.pow(1 - progresso, 3))));
        if (progresso < 1) frame = requestAnimationFrame(animar);
      };
      frame = requestAnimationFrame(animar);
    });

    observador.observe(elemento);
    return () => {
      observador.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [fim]);

  return { ref, valor };
}
