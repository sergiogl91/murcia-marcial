// Convierte un texto cualquiera (de la URL o de un <select>) en una opción válida, o en null.
export const oneOf =
  <T>(options: readonly T[]) =>
  (value: unknown): T | null =>
    options.find((option) => option === value) ?? null;
