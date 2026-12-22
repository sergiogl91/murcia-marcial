import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import dojos from '../../../../public/data/dojos.json';
import { DojoSearch } from './dojo-search';

describe('DojoSearch', () => {
  it('pide los dojos y pinta una tarjeta por cada uno', async () => {
    TestBed.configureTestingModule({ providers: [provideHttpClientTesting()] });
    const fixture = TestBed.createComponent(DojoSearch);
    const http = TestBed.inject(HttpTestingController);
    const cards = () => (fixture.nativeElement as HTMLElement).querySelectorAll('app-dojo-card');

    await fixture.whenStable();
    expect(cards()).toHaveLength(0);

    http.expectOne('data/dojos.json').flush(dojos);
    await fixture.whenStable();
    expect(cards()).toHaveLength(dojos.length);
    http.verify();
  });
});
