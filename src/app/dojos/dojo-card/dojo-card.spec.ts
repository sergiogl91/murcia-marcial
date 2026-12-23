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
  async function render(value: Dojo) {
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
    const fixture = TestBed.createComponent(DojoCard);
    fixture.componentRef.setInput('dojo', value);
    await fixture.whenStable();
    return fixture.nativeElement as HTMLElement;
  }

  it('resume el dojo: nombre, municipio, etiquetas y días', async () => {
    const element = await render(dojo);
    const tags = [...element.querySelectorAll('app-dojo-tags li')].map((tag) =>
      tag.textContent?.trim(),
    );
    const active = [...element.querySelectorAll('.days .active')].map((day) => day.textContent);

    expect(element.querySelector('h2')?.textContent?.trim()).toBe('Dojo de Prueba');
    expect(element.textContent).toContain('Murcia');
    expect(tags).toEqual(['Judo', 'Hapkido', 'Desde 6 años', 'Origen: Japón', 'Origen: Corea']);
    expect(element.textContent).toContain('Días con clase: Lunes, Martes');
    expect(active).toEqual(['L', 'M']);
  });

  it('muestra un dibujo por cada arte marcial', async () => {
    const images = [...(await render(dojo)).querySelectorAll('.illustrations img')];
    expect(images.map((img) => img.getAttribute('src'))).toEqual([
      'illustrations/judo.svg',
      'illustrations/hapkido.svg',
    ]);
  });

  it('indica la edad máxima si todas las clases la tienen', async () => {
    const element = await render({ ...dojo, classes: [dojo.classes[0]] });
    expect(element.textContent).toContain('De 6 a 12 años');
  });
});
