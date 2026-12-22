import { groupClasses } from './class-groups';
import { DojoClass } from './dojo';

const kids = { art: 'Judo', startTime: '17:00', endTime: '18:00', minAge: 6, maxAge: 12 } as const;

describe('groupClasses', () => {
  it('junta las clases iguales de días distintos, en el orden de la semana', () => {
    const classes: DojoClass[] = [
      { ...kids, day: 'Jueves' },
      { ...kids, day: 'Martes' },
    ];
    expect(groupClasses(classes)).toEqual([{ ...kids, days: ['Martes', 'Jueves'] }]);
  });

  it('no junta clases a la misma hora si cambian el arte o la edad', () => {
    const classes: DojoClass[] = [
      { ...kids, day: 'Lunes' },
      { ...kids, day: 'Lunes', minAge: 18, maxAge: null },
      { ...kids, day: 'Lunes', art: 'Aikido' },
    ];
    expect(groupClasses(classes)).toHaveLength(3);
  });
});
