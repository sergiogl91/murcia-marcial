import { agesOf, artsOf } from './class-summary';
import { DojoClass } from './dojo';

function classFor(minAge: number, maxAge: number | null): DojoClass {
  return { art: 'Judo', day: 'Lunes', startTime: '18:00', endTime: '19:00', minAge, maxAge };
}

describe('resumen de las clases', () => {
  it('junta las edades de todas las clases', () => {
    expect(agesOf([classFor(6, 9), classFor(4, 14)])).toEqual({ minAge: 4, maxAge: 14 });
    expect(agesOf([classFor(6, 9), classFor(16, null)])).toEqual({ minAge: 6, maxAge: null });
  });

  it('no inventa edades si no hay clases', () => {
    expect(agesOf([])).toBeNull();
  });

  it('no repite las artes', () => {
    expect(artsOf([classFor(6, 9), classFor(4, 14)])).toEqual(['Judo']);
  });
});
