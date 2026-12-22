import { Dojo, MartialArt, Municipality, Weekday } from './dojo';

// null significa "sin filtrar por esto".
export interface DojoCriteria {
  art: MartialArt | null;
  municipality: Municipality | null;
  age: number | null;
  day: Weekday | null;
}

export function filterDojos(dojos: Dojo[], criteria: DojoCriteria): Dojo[] {
  const { art, municipality, age, day } = criteria;

  return dojos.filter(
    (dojo) =>
      (municipality === null || dojo.municipality === municipality) &&
      // Una misma clase tiene que cumplirlo todo: no vale judo el lunes y otra arte el martes.
      dojo.classes.some(
        (c) =>
          (art === null || c.art === art) &&
          (day === null || c.day === day) &&
          (age === null || (age >= c.minAge && (c.maxAge === null || age <= c.maxAge))),
      ),
  );
}
