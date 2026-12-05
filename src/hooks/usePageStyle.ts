import { useLayoutEffect } from 'react';

/**
 * Carrega o CSS de uma página só enquanto ela está aberta,
 * igual ao site original (cada HTML carregava o seu CSS).
 * Assim as regras de uma página não interferem nas outras.
 */
export function usePageStyle(css: string, pagina: string): void {
  useLayoutEffect(() => {
    const style = document.createElement('style');
    style.dataset.pagina = pagina;
    style.textContent = css;
    document.head.appendChild(style);
    document.body.dataset.page = pagina;

    return () => {
      style.remove();
    };
  }, [css, pagina]);
}
