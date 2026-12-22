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
    expect([...page.querySelectorAll('h3')].map((h3) => h3.textContent)).toEqual([
      'Martes',
      'Jueves',
    ]);
    expect(page.querySelector('li')?.textContent).toContain('17:30–18:30');
    expect(page.querySelector('li')?.textContent).toContain('De 6 a 12 años');

    const { violations } = await axe.run(page, { rules: { 'color-contrast': { enabled: false } } });
    expect(violations.map((violation) => violation.id)).toEqual([]);
  });

  it('avisa si el dojo no existe', async () => {
    const { page } = await open('/dojos/patata');
    expect(page.querySelector('[role=alert]')?.textContent).toBe('Este dojo no existe.');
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
  });
});
