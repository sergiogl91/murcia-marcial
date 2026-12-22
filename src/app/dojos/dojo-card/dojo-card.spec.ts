import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Dojo } from '../dojo';
import { DojoCard } from './dojo-card';

const dojo: Dojo = {
  id: 'prueba',
  name: 'Dojo de Prueba',
  municipality: 'Murcia',
  description: 'Descripción de prueba.',
  classes: [
    { art: 'Judo', day: 'Lunes', startTime: '17:00', endTime: '18:00', minAge: 6, maxAge: 12 },
    {
      art: 'Hapkido',
      day: 'Martes',
      startTime: '20:00',
      endTime: '21:30',
      minAge: 16,
      maxAge: null,
    },
  ],
};

describe('DojoCard', () => {
  it('muestra los datos del dojo que recibe y sus clases', async () => {
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
    const fixture = TestBed.createComponent(DojoCard);
    fixture.componentRef.setInput('dojo', dojo);
    await fixture.whenStable();
    const element = fixture.nativeElement as HTMLElement;
    const classes = [...element.querySelectorAll('li')].map((li) => li.textContent);

    expect(element.querySelector('h2')?.textContent?.trim()).toBe('Dojo de Prueba');
    expect(classes).toHaveLength(2);
    expect(classes[0]).toContain('De 6 a 12 años');
    expect(classes[1]).toContain('Desde 16 años');
    expect(element.querySelector('p')?.textContent).toBe('Murcia · Judo y Hapkido');
    // Un dibujo por arte, y cada horario dice de cuál es.
    expect([...element.querySelectorAll('img')].map((img) => img.getAttribute('src'))).toEqual([
      'illustrations/judo.svg',
      'illustrations/hapkido.svg',
    ]);
    expect(classes[1]).toContain('Mar');
    expect(classes[1]).toContain('Hapkido');
  });
});
