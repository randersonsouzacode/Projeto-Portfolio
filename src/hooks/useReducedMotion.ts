/** true quando o sistema pede menos animações (acessibilidade) */
export const prefereMenosMovimento = (): boolean =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;
