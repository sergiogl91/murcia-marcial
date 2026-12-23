import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter, Router, withComponentInputBinding } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import axe from 'axe-core';
import dojos from '../../../../public/data/dojos.json';
import { routes } from '../../app.routes';

describe('DojoDetail', () => {
  async function start(url: string) {
    TestBed.configureTestingModule({
      providers: [provideRouter(routes, withComponentInputBinding()), provideHttpClientTesting()],
    });
    const harness = await RouterTestingHarness.create(url);
    return {
      page: harness.routeNativeElement!,
      http: TestBed.inject(HttpTestingController),
      stable: () => harness.fixture.whenStable(),
    };
  }

  async function open(url: string) {
    const app = await start(url);
    app.http.expectOne('data/dojos.json').flush(dojos);
    await app.stable();
    return app;
  }

  it('muestra el dojo de la URL', async () => {
    const { page } = await open('/dojos/grulla-gris');
    expect(page.querySelector('h1')?.textContent).toBe('Dojo Grulla Gris');
    expect(document.title).toBe('Dojo Grulla Gris · Murcia Marcial');
    const text = (selector: string) =>
      [...page.querySelectorAll(selector)].map((element) => element.textContent?.trim());

    expect(text('app-dojo-tags li')).toEqual(['Hapkido', 'Desde 6 años', 'Origen: Corea']);
    expect(text('h3')).toEqual(['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado']);
    expect(text('section.empty h3')).toEqual(['Lunes', 'Miércoles', 'Viernes', 'Sábado']);
    expect(text('.week li')[0]).toContain('17:30–18:30');
    expect(text('.week li')[0]).toContain('De 6 a 12 años');

    const { violations } = await axe.run(page, { rules: { 'color-contrast': { enabled: false } } });
    expect(violations.map((violation) => violation.id)).toEqual([]);
  });

  it('no repite el país si las dos artes vienen del mismo', async () => {
    const { page } = await open('/dojos/almendro-en-flor');
    const tags = [...page.querySelectorAll('app-dojo-tags li')].map((tag) =>
      tag.textContent?.trim(),
    );
    expect(tags.filter((tag) => tag?.startsWith('Origen'))).toEqual(['Origen: Japón']);
    expect(page.querySelectorAll('.illustrations img').length).toBe(2);
  });

  it('avisa si el dojo no existe', async () => {
    const { page } = await open('/dojos/patata');
    expect(page.querySelector('[role=alert] h1')?.textContent).toBe('Este dojo no existe');
  });

  it('distingue un fallo de carga de un dojo que no existe', async () => {
    const { page, http, stable } = await start('/dojos/grulla-gris');
    http.expectOne('data/dojos.json').flush('', { status: 500, statusText: 'Error' });
    await stable();
    expect(page.querySelector('[role=alert]')?.textContent).toContain('No hemos podido cargar');
  });

  it('una ruta desconocida lleva al buscador', async () => {
    await start('/patata');
    expect(TestBed.inject(Router).url).toBe('/');
    expect(document.title).toBe('Encuentra tu dojo · Murcia Marcial');
  });
});
