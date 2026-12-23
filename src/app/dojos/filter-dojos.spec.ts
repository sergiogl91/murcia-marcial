import { Dojo } from './dojo';
import { DojoCriteria, filterDojos } from './filter-dojos';

const tiger: Dojo = {
  id: 'tigre',
  name: 'Tigre',
  municipality: 'Lorca',
  description: '',
  classes: [
    {
      art: 'Kickboxing',
      day: 'Lunes',
      startTime: '20:00',
      endTime: '21:00',
      minAge: 16,
      maxAge: null,
    },
    { art: 'Judo', day: 'Martes', startTime: '17:00', endTime: '18:00', minAge: 6, maxAge: 12 },
  ],
};
const crane: Dojo = {
  id: 'grulla',
  name: 'Grulla',
  municipality: 'Murcia',
  description: '',
  classes: [
    { art: 'Judo', day: 'Lunes', startTime: '18:00', endTime: '19:00', minAge: 14, maxAge: null },
  ],
};

const search = (criteria: Partial<DojoCriteria>) =>
  filterDojos([tiger, crane], {
    art: [],
    municipality: [],
    age: null,
    day: [],
    ...criteria,
  }).map((dojo) => dojo.id);

describe('filterDojos', () => {
  it('sin filtros devuelve todos', () => {
    expect(search({})).toEqual(['tigre', 'grulla']);
  });

  it('filtra por municipio', () => {
    expect(search({ municipality: ['Murcia'] })).toEqual(['grulla']);
  });

  it('exige que una misma clase cumpla arte y día', () => {
    expect(search({ art: ['Judo'], day: ['Lunes'] })).toEqual(['grulla']);
  });

  it('dentro de un filtro basta con cumplir uno de los valores', () => {
    expect(search({ day: ['Lunes', 'Martes'] })).toEqual(['tigre', 'grulla']);
    expect(search({ municipality: ['Lorca', 'Yecla'] })).toEqual(['tigre']);
  });

  it('entre filtros distintos hay que cumplirlos todos', () => {
    expect(search({ art: ['Kickboxing', 'Aikido'], day: ['Martes', 'Jueves'] })).toEqual([]);
  });

  it('incluye las edades límite', () => {
    expect(search({ age: 5 })).toEqual([]);
    expect(search({ age: 6 })).toEqual(['tigre']);
    expect(search({ age: 12 })).toEqual(['tigre']);
    expect(search({ age: 13 })).toEqual([]);
  });

  it('sin edad máxima admite cualquier edad superior', () => {
    expect(search({ age: 80 })).toEqual(['tigre', 'grulla']);
  });
});
