import dojos from '../../../public/data/dojos.json';
import { MARTIAL_ARTS, MUNICIPALITIES, WEEKDAYS } from './dojo';

// TypeScript no comprueba el JSON que se descarga al ejecutar la app, así que lo hace este test.
describe('dojos.json', () => {
  it('no repite ids', () => {
    expect(new Set(dojos.map((dojo) => dojo.id)).size).toBe(dojos.length);
  });

  it.each(dojos)('$name tiene datos válidos', (dojo) => {
    expect(MUNICIPALITIES).toContain(dojo.municipality);
    expect(dojo.classes.length).toBeGreaterThan(0);

    for (const { art, day, startTime, endTime, minAge, maxAge } of dojo.classes) {
      expect(MARTIAL_ARTS).toContain(art);
      expect(WEEKDAYS).toContain(day);
      expect(startTime).toMatch(/^\d{2}:\d{2}$/);
      expect(endTime).toMatch(/^\d{2}:\d{2}$/);
      expect(startTime < endTime).toBe(true);
      expect(maxAge === null || minAge <= maxAge).toBe(true);
    }
  });

  it('cubre todas las artes y municipios, para que ningún filtro salga vacío', () => {
    expect(new Set(dojos.flatMap((d) => d.classes.map((c) => c.art))).size).toBe(
      MARTIAL_ARTS.length,
    );
    expect(new Set(dojos.map((d) => d.municipality)).size).toBe(MUNICIPALITIES.length);
  });
});
