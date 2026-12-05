import { useEffect } from 'react';
import { prefereMenosMovimento } from './useReducedMotion';

/**
 * Mostra com animação os elementos com a classe "reveal"
 * quando eles entram na tela. Roda de novo a cada troca de página.
 */
export function useReveal(chave: string): void {
  useEffect(() => {
    const semAnimacao = prefereMenosMovimento();

    const revelar = () => {
      document.querySelectorAll<HTMLElement>('.reveal:not(.is-visible)').forEach((elemento) => {
        if (semAnimacao || elemento.getBoundingClientRect().top < window.innerHeight - 60) {
          elemento.classList.add('is-visible');
        }
      });
    };

    revelar();
    const timer = window.setTimeout(revelar, 150);
    window.addEventListener('scroll', revelar, { passive: true });
    window.addEventListener('resize', revelar);

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('scroll', revelar);
      window.removeEventListener('resize', revelar);
    };
  }, [chave]);
}
