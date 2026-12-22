import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { map, Observable } from 'rxjs';
import { Dojo } from './dojo';

@Service()
export class DojoApi {
  private readonly http = inject(HttpClient);

  getDojos(): Observable<Dojo[]> {
    // Ruta relativa para que funcione aunque la web se publique en una subcarpeta.
    return this.http.get<Dojo[]>('data/dojos.json');
  }

  getDojo(id: string): Observable<Dojo | undefined> {
    return this.getDojos().pipe(map((dojos) => dojos.find((dojo) => dojo.id === id)));
  }
}
