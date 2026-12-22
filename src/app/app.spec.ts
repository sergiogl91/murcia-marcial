import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { App } from './app';

describe('App', () => {
  it('muestra la marca con enlace al inicio y avisa de que es una demo', async () => {
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const header = (fixture.nativeElement as HTMLElement).querySelector('header')!;

    expect(header.querySelector('a')?.textContent?.trim()).toBe('Murcia Marcial');
    expect(header.querySelector('a')?.getAttribute('href')).toBe('/');
    expect(header.textContent).toContain('dojos ficticios');
  });
});
