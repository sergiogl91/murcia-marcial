// Las listas existen también al ejecutar la app: los filtros y los tests las recorren.
// Los tipos se sacan de ellas para no mantener los mismos valores en dos sitios.
export const MARTIAL_ARTS = [
  'Aikido',
  'Hapkido',
  'Jiu-jitsu brasileño',
  'Judo',
  'Kárate',
  'Kickboxing',
  'Taekwondo',
] as const;

export const MUNICIPALITIES = [
  'Águilas',
  'Alcantarilla',
  'Caravaca de la Cruz',
  'Cartagena',
  'Ceutí',
  'Cieza',
  'Lorca',
  'Lorquí',
  'Molina de Segura',
  'Murcia',
  'San Javier',
  'Yecla',
] as const;

export const WEEKDAYS = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'] as const;

export type MartialArt = (typeof MARTIAL_ARTS)[number];
export type Municipality = (typeof MUNICIPALITIES)[number];
export type Weekday = (typeof WEEKDAYS)[number];

// En los calendarios en español, X es miércoles: la M ya es martes.
export const weekdayLetter = (day: Weekday): string => (day === 'Miércoles' ? 'X' : day[0]);

export interface DojoClass {
  // El arte va en la clase y no en el dojo porque un dojo puede enseñar varias.
  art: MartialArt;
  day: Weekday;
  startTime: string;
  endTime: string;
  minAge: number;
  // null significa que no hay edad máxima.
  maxAge: number | null;
}

export interface Dojo {
  id: string;
  name: string;
  municipality: Municipality;
  description: string;
  classes: DojoClass[];
}
