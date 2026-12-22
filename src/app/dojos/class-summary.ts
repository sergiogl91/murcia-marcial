import { DojoClass, MartialArt } from './dojo';

export function artsOf(classes: DojoClass[]): MartialArt[] {
  return [...new Set(classes.map((c) => c.art))];
}

// Devuelve null si no hay clases: sin ellas no hay edades que resumir.
export function agesOf(classes: DojoClass[]): Pick<DojoClass, 'minAge' | 'maxAge'> | null {
  if (classes.length === 0) return null;

  const maxAges = classes.map((c) => c.maxAge);
  return {
    minAge: Math.min(...classes.map((c) => c.minAge)),
    // Basta una clase sin edad máxima para que el dojo no la tenga.
    maxAge: maxAges.includes(null) ? null : Math.max(...maxAges.map(Number)),
  };
}
