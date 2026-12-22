import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter, Router, withComponentInputBinding } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import dojos from '../../../../public/data/dojos.json';
import { routes } from '../../app.routes';

describe('DojoSearch', () => {
  async function open(url: string) {
    TestBed.configureTestingModule({
      providers: [provideRouter(routes, withComponentInputBinding()), provideHttpClientTesting()],
    });
    const harness = await RouterTestingHarness.create(url);
    TestBed.inject(HttpTestingController).expectOne('data/dojos.json').flush(dojos);
    await harness.fixture.whenStable();

    const page = harness.routeNativeElement!;
    return {
      page,
      router: TestBed.inject(Router),
      stable: () => harness.fixture.whenStable(),
      names: () => [...page.querySelectorAll('h2')].map((h2) => h2.textContent),
    };
  }

  it('sin filtros pinta una tarjeta por cada dojo', async () => {
    const { names } = await open('/');
    expect(names()).toHaveLength(dojos.length);
  });

  it('aplica los filtros que vienen en la URL', async () => {
    const { names } = await open('/?art=Judo&day=Lunes');
    expect(names()).toEqual(['Dojo Marea Alta', 'Almendro en Flor']);
  });

  it('ignora los valores de la URL que no existen', async () => {
    const { names } = await open('/?art=Patata&age=abc');
    expect(names()).toHaveLength(dojos.length);
  });

  it('guarda la edad en la URL sin perder los demás filtros', async () => {
    const { page, router, stable, names } = await open('/?art=Judo');
    const age = page.querySelector('input')!;
    age.value = '4';
    age.dispatchEvent(new Event('input'));
    await stable();

    expect(router.url).toBe('/?art=Judo&age=4');
    expect(names()).toEqual(['Dojo Huerta Serena']);
    expect(page.querySelector('[role=status]')?.textContent).toBe('1 dojo');
  });

  it('al limpiar quita todos los filtros de la URL', async () => {
    const { page, router, stable, names } = await open('/?art=Judo&age=4&day=Martes');
    page.querySelector('button')!.click();
    await stable();

    expect(router.url).toBe('/');
    expect(names()).toHaveLength(dojos.length);
    expect(page.querySelector('input')!.value).toBe('');
  });
});
