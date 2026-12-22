import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import dojos from '../../../../public/data/dojos.json';
import { DojoSearch } from './dojo-search';

describe('DojoSearch', () => {
  async function setup() {
    TestBed.configureTestingModule({ providers: [provideHttpClientTesting()] });
    const fixture = TestBed.createComponent(DojoSearch);
    const http = TestBed.inject(HttpTestingController);
    const element = fixture.nativeElement as HTMLElement;
    await fixture.whenStable();
    return { fixture, http, element, cards: () => element.querySelectorAll('app-dojo-card') };
  }

  it('pide los dojos y pinta una tarjeta por cada uno', async () => {
    const { fixture, http, cards } = await setup();
    expect(cards()).toHaveLength(0);

    http.expectOne('data/dojos.json').flush(dojos);
    await fixture.whenStable();
    expect(cards()).toHaveLength(dojos.length);
    http.verify();
  });

  it('actualiza el listado al escribir una edad y lo recupera al limpiar', async () => {
    const { fixture, http, element, cards } = await setup();
    http.expectOne('data/dojos.json').flush(dojos);
    await fixture.whenStable();

    const age = element.querySelector('input')!;
    age.value = '4';
    age.dispatchEvent(new Event('input'));
    await fixture.whenStable();
    expect(cards()).toHaveLength(1);
    expect(element.querySelector('[role=status]')?.textContent).toBe('1 dojo');

    element.querySelector('button')!.click();
    await fixture.whenStable();
    expect(cards()).toHaveLength(dojos.length);
    expect(age.value).toBe('');
  });
});
