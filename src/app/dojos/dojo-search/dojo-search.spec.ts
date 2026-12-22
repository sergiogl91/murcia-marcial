import { TestBed } from '@angular/core/testing';
import { DojoSearch } from './dojo-search';

describe('DojoSearch', () => {
  it('pinta una tarjeta por cada dojo', async () => {
    const fixture = TestBed.createComponent(DojoSearch);
    await fixture.whenStable();
    const element = fixture.nativeElement as HTMLElement;

    expect(element.querySelectorAll('app-dojo-card')).toHaveLength(3);
  });
});
