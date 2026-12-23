// Convierte lo que venga (de la URL o de un <select>) en una lista solo con opciones válidas.
export const manyOf =
  <T>(options: readonly T[]) =>
  (value: unknown): T[] => {
    // El router da un texto si el parámetro sale una vez y una lista si se repite.
    const values: unknown[] = Array.isArray(value) ? value : [value];
    return options.filter((option) => values.includes(option));
  };

// Pone el valor si no estaba y lo quita si estaba, sin modificar la lista original.
export const toggle = <T>(list: readonly T[], value: T): T[] =>
  list.includes(value) ? list.filter((item) => item !== value) : [...list, value];
