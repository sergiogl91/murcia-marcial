import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    title: 'Encuentra tu dojo · Murcia Marcial',
    loadComponent: () => import('./dojos/dojo-search/dojo-search').then((m) => m.DojoSearch),
  },
  {
    // Sin title: lo pone la ficha, porque depende del dojo que se cargue.
    path: 'dojos/:id',
    loadComponent: () => import('./dojos/dojo-detail/dojo-detail').then((m) => m.DojoDetail),
  },
  { path: '**', redirectTo: '' },
];
