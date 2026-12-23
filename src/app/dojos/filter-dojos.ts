import { Dojo, MartialArt, Municipality, Weekday } from './dojo';

// Una lista vacía o un null significan "sin filtrar por esto".
// En singular porque son los nombres de los parámetros de la URL: ?day=Lunes&day=Martes
export interface DojoCriteria {
  art: MartialArt[];
  municipality: Municipality[];
  age: number | null;
  day: Weekday[];
}

const matches = <T>(selected: T[], value: T): boolean =>
  selected.length === 0 || selected.includes(value);

export function filterDojos(dojos: Dojo[], criteria: DojoCriteria): Dojo[] {
  const { art, municipality, age, day } = criteria;

  return dojos.filter(
    (dojo) =>
      matches(municipality, dojo.municipality) &&
      // Una misma clase tiene que cumplirlo todo: no vale judo el lunes y otra arte el martes.
      dojo.classes.some(
        (c) =>
          matches(art, c.art) &&
          matches(day, c.day) &&
          (age === null || (age >= c.minAge && (c.maxAge === null || age <= c.maxAge))),
      ),
  );
}
