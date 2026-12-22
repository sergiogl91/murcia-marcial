import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { App } from './app';

@Component({ template: '' })
class Page {}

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

  it('lleva el foco al contenido al cambiar de página, pero no al filtrar', async () => {
    TestBed.configureTestingModule({
      providers: [
        provideRouter([
          { path: '', component: Page },
          { path: 'dojos/:id', component: Page },
        ]),
      ],
    });
    const fixture = TestBed.createComponent(App);
    const router = TestBed.inject(Router);
    const main = (fixture.nativeElement as HTMLElement).querySelector('main');

    await router.navigateByUrl('/');
    await router.navigateByUrl('/?day=Lunes');
    expect(document.activeElement).not.toBe(main);

    await router.navigateByUrl('/dojos/grulla-gris');
    expect(document.activeElement).toBe(main);
  });
});
