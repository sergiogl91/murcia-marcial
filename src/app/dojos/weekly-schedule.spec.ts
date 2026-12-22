import { DojoClass, Weekday } from './dojo';
import { weeklySchedule } from './weekly-schedule';

function classOn(day: Weekday, startTime: string): DojoClass {
  return { art: 'Judo', day, startTime, endTime: '22:00', minAge: 6, maxAge: null };
}

describe('weeklySchedule', () => {
  it('ordena los días de la semana y las horas de cada día', () => {
    const schedule = weeklySchedule([
      classOn('Jueves', '18:00'),
      classOn('Lunes', '20:00'),
      classOn('Lunes', '09:30'),
    ]);

    expect(schedule.map(({ day }) => day)).toEqual(['Lunes', 'Jueves']);
    expect(schedule[0].classes.map((c) => c.startTime)).toEqual(['09:30', '20:00']);
  });

  it('no devuelve días si no hay clases', () => {
    expect(weeklySchedule([])).toEqual([]);
  });
});
