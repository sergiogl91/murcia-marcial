import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter, Router, withComponentInputBinding } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import axe from 'axe-core';
import dojos from '../../../../public/data/dojos.json';
import { routes } from '../../app.routes';

describe('DojoSearch', () => {
  async function start(url: string) {
    TestBed.configureTestingModule({
      providers: [provideRouter(routes, withComponentInputBinding()), provideHttpClientTesting()],
    });
    const harness = await RouterTestingHarness.create(url);
    const page = harness.routeNativeElement!;
    return {
      harness,
      page,
      router: TestBed.inject(Router),
      http: TestBed.inject(HttpTestingController),
      stable: () => harness.fixture.whenStable(),
      names: () => [...page.querySelectorAll('h2')].map((h2) => h2.textContent?.trim()),
      button: (text: string) =>
        [...page.querySelectorAll('button')].find((b) => b.textContent?.trim() === text),
      status: () => page.querySelector('[role=status]')?.textContent?.trim(),
    };
  }

  async function open(url: string) {
    const app = await start(url);
    app.http.expectOne('data/dojos.json').flush(dojos);
    await app.stable();
    return app;
  }

  // jsdom no calcula colores, así que el contraste se revisa en un navegador real.
  async function accessibilityErrors(page: HTMLElement) {
    const { violations } = await axe.run(page, { rules: { 'color-contrast': { enabled: false } } });
    return violations.map((violation) => violation.id);
  }

  it('sin filtros pinta una tarjeta por cada dojo', async () => {
    const { names } = await open('/');
    expect(names()).toHaveLength(dojos.length);
  });

  it('aplica los filtros que vienen en la URL', async () => {
    const { names } = await open('/?art=Judo&day=Lunes');
    expect(names()).toEqual(['Dojo Marea Alta', 'Almendro en Flor']);
  });

  it('admite varios valores del mismo filtro en la URL', async () => {
    const { names, button } = await open('/?municipality=Lorca&municipality=Yecla');
    const expected = dojos.filter((dojo) => ['Lorca', 'Yecla'].includes(dojo.municipality));
    expect(names()).toEqual(expected.map((dojo) => dojo.name));
    // Se cuentan filtros usados, no valores elegidos.
    expect(button('Filtros (1)')).toBeDefined();
  });

  it('ignora los valores de la URL que no existen', async () => {
    const { names } = await open('/?art=Patata&age=abc');
    expect(names()).toHaveLength(dojos.length);
  });

  it('guarda la edad en la URL sin perder los demás filtros', async () => {
    const { page, router, stable, names, status } = await open('/?art=Judo');
    const age = page.querySelector('input')!;
    age.value = '4';
    age.dispatchEvent(new Event('input'));
    await stable();

    expect(router.url).toBe('/?art=Judo&age=4');
    expect(names()).toEqual(['Dojo Huerta Serena']);
    expect(status()).toBe('1 dojo');
  });

  it('las casillas suman artes a la URL y al quitarlas vuelve a buscar en todas', async () => {
    const { page, router, stable } = await open('/?day=Lunes');
    const arts = page.querySelector('app-multi-select')!;
    arts.querySelector('button')!.click();
    await stable();
    expect(await accessibilityErrors(page)).toEqual([]);

    const art = (name: string) =>
      [...arts.querySelectorAll('label')].find((l) => l.textContent?.trim() === name)!;
    art('Judo').click();
    await stable();
    art('Aikido').click();
    await stable();
    expect(router.parseUrl(router.url).queryParams).toEqual({
      day: 'Lunes',
      art: ['Judo', 'Aikido'],
    });

    art('Judo').click();
    await stable();
    art('Aikido').click();
    await stable();
    expect(router.url).toBe('/?day=Lunes');
  });

  it('los días se suman y se quitan pulsando sus botones', async () => {
    const { page, router, stable } = await open('/?day=Lunes');
    const day = (name: string) =>
      page.querySelector<HTMLButtonElement>(`app-dojo-filters button[aria-label=${name}]`)!;
    const pressed = () =>
      [...page.querySelectorAll('app-dojo-filters [aria-pressed=true]')].map((b) => b.ariaLabel);
    expect(pressed()).toEqual(['Lunes']);

    day('Martes').click();
    await stable();
    expect(router.url).toBe('/?day=Lunes&day=Martes');
    expect(pressed()).toEqual(['Lunes', 'Martes']);

    day('Lunes').click();
    await stable();
    expect(router.url).toBe('/?day=Martes');

    day('Martes').click();
    await stable();
    expect(router.url).toBe('/');
  });

  it('el botón de filtros dice cuántos hay puestos y si el panel está abierto', async () => {
    const { button, stable } = await open('/?day=Lunes&art=Judo');
    const toggle = button('Filtros (2)')!;
    expect(toggle.getAttribute('aria-expanded')).toBe('false');
    toggle.click();
    await stable();
    expect(toggle.getAttribute('aria-expanded')).toBe('true');
  });

  it('al limpiar quita todos los filtros de la URL', async () => {
    const { page, router, stable, names, button } = await open('/?art=Judo&age=4&day=Martes');
    button('Limpiar filtros')!.click();
    await stable();

    expect(router.url).toBe('/');
    expect(button('Limpiar filtros')).toBeUndefined();
    expect(document.activeElement).toBe(page.querySelector('[role=status]'));
    expect(names()).toHaveLength(dojos.length);
    expect(page.querySelector('input')!.value).toBe('');
  });

  it('avisa mientras carga', async () => {
    const { http, stable, status } = await start('/');
    expect(status()).toBe('Cargando dojos…');

    http.expectOne('data/dojos.json').flush(dojos);
    await stable();
    expect(status()).toBe(`${dojos.length} dojos`);
  });

  it('si falla la carga lo explica y permite reintentar', async () => {
    const { page, http, stable, names } = await start('/');
    http.expectOne('data/dojos.json').flush('', { status: 500, statusText: 'Error' });
    await stable();
    const alert = page.querySelector('[role=alert]')!;
    expect(alert.textContent).toContain('No hemos podido cargar los dojos');
    expect(await accessibilityErrors(page)).toEqual([]);

    alert.querySelector('button')!.click();
    TestBed.tick();
    http.expectOne('data/dojos.json').flush(dojos);
    await stable();
    expect(page.querySelector('[role=alert]')).toBeNull();
    expect(names()).toHaveLength(dojos.length);
  });

  it('avisa cuando ningún dojo cumple los filtros', async () => {
    const { page, names, status } = await open('/?art=Aikido&age=3');
    expect(names()).toEqual([]);
    expect(status()).toBe('0 dojos');
    expect(page.textContent).toContain('Ningún dojo cumple todos los filtros');
  });

  it('no tiene errores de accesibilidad detectables', async () => {
    const { page } = await open('/');
    expect(await accessibilityErrors(page)).toEqual([]);
  });

  it('el mapa cuenta los dojos de cada municipio y filtra al pulsar', async () => {
    const { page, router, stable, status, button } = await open('/?art=Judo');
    expect(page.querySelector('app-dojo-map')).toBeNull();

    button('Ver mapa')!.click();
    await vi.waitFor(() => expect(page.querySelector('.dojo-marker')).not.toBeNull());
    await stable();

    const judoDojos = dojos.filter((dojo) => dojo.classes.some((c) => c.art === 'Judo'));
    const inCartagena = judoDojos.filter((dojo) => dojo.municipality === 'Cartagena').length;
    const markers = () =>
      [...page.querySelectorAll<HTMLButtonElement>('.dojo-marker button')].filter((b) => !b.hidden);
    const total = () => markers().reduce((sum, b) => sum + Number(b.textContent), 0);
    const cartagena = () => markers().find((b) => b.title === 'Cartagena')!;
    expect(total()).toBe(judoDojos.length);
    expect(await accessibilityErrors(page)).toEqual([]);

    cartagena().click();
    await stable();
    expect(router.url).toBe('/?art=Judo&municipality=Cartagena');
    expect(status()).toBe(`${inCartagena} ${inCartagena === 1 ? 'dojo' : 'dojos'}`);
    expect(cartagena().ariaPressed).toBe('true');
    // Los demás municipios siguen en el mapa para poder cambiar.
    expect(total()).toBe(judoDojos.length);

    // Un segundo municipio se suma al primero.
    const other = markers().find((b) => b.title !== 'Cartagena')!;
    other.click();
    await stable();
    expect(router.parseUrl(router.url).queryParams['municipality']).toEqual([
      'Cartagena',
      other.title,
    ]);
    other.click();
    await stable();

    cartagena().click();
    await stable();
    expect(router.url).toBe('/?art=Judo');
  });

  it('abre la ficha de un dojo y vuelve con los mismos filtros', async () => {
    const { harness, page, router, http, stable } = await open('/?art=Judo&day=Lunes');

    page.querySelector<HTMLAnchorElement>('h2 a')!.click();
    // stable() no termina con una petición a medias, así que primero respondemos a la de la ficha.
    await vi.waitFor(() => http.expectOne('data/dojos.json').flush(dojos));
    await stable();
    expect(router.url).toBe('/dojos/marea-alta?art=Judo&day=Lunes');
    expect(harness.routeNativeElement!.querySelector('h1')?.textContent).toBe('Dojo Marea Alta');

    harness.routeNativeElement!.querySelector<HTMLAnchorElement>('a')!.click();
    await vi.waitFor(() => http.expectOne('data/dojos.json').flush(dojos));
    await stable();
    expect(router.url).toBe('/?art=Judo&day=Lunes');
    expect(harness.routeNativeElement!.querySelectorAll('app-dojo-card')).toHaveLength(2);
  });
});
