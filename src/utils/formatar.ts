/** 6 → "06" */
export const doisDigitos = (numero: number): string => String(numero).padStart(2, '0');
