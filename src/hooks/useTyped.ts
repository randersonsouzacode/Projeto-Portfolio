import { useEffect, useState } from 'react';
import { prefereMenosMovimento } from './useReducedMotion';

/** Efeito de texto sendo digitado e apagado, palavra por palavra */
export function useTyped(palavras: string[]): string {
  const [texto, setTexto] = useState(palavras[0] ?? '');

  useEffect(() => {
    if (palavras.length === 0 || prefereMenosMovimento()) {
      setTexto(palavras[0] ?? '');
      return;
    }

    let indicePalavra = 0;
    let letras = 0;
    let apagando = false;
    let timer: number;

    const passo = () => {
      const palavra = palavras[indicePalavra];
      setTexto(palavra.slice(0, letras));
      letras += apagando ? -1 : 1;
      let espera = apagando ? 40 : 90;

      if (!apagando && letras > palavra.length) {
        apagando = true;
        espera = 1400;
      } else if (apagando && letras < 0) {
        apagando = false;
        indicePalavra = (indicePalavra + 1) % palavras.length;
        letras = 0;
        espera = 300;
      }

      timer = window.setTimeout(passo, espera);
    };

    passo();
    return () => window.clearTimeout(timer);
  }, [palavras]);

  return texto;
}
