import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./dojos/dojo-search/dojo-search').then((m) => m.DojoSearch),
  },
  {
    path: 'dojos/:id',
    loadComponent: () => import('./dojos/dojo-detail/dojo-detail').then((m) => m.DojoDetail),
  },
  { path: '**', redirectTo: '' },
];
