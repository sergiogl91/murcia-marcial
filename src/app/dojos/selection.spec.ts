import { manyOf, toggle } from './selection';

describe('manyOf', () => {
  const toDays = manyOf(['Lunes', 'Martes', 'Jueves']);

  it('acepta un valor suelto o una lista', () => {
    expect(toDays('Lunes')).toEqual(['Lunes']);
    expect(toDays(['Lunes', 'Jueves'])).toEqual(['Lunes', 'Jueves']);
  });

  it('descarta lo desconocido y lo repetido', () => {
    expect(toDays(['Lunes', 'Patata', 'Lunes'])).toEqual(['Lunes']);
    expect(toDays('')).toEqual([]);
    expect(toDays(undefined)).toEqual([]);
  });
});

describe('toggle', () => {
  it('añade o quita sin tocar la lista original', () => {
    const list = ['a', 'b'];
    expect(toggle(list, 'c')).toEqual(['a', 'b', 'c']);
    expect(toggle(list, 'a')).toEqual(['b']);
    expect(list).toEqual(['a', 'b']);
  });
});
