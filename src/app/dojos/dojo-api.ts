import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { Observable } from 'rxjs';
import { Dojo } from './dojo';

@Service()
export class DojoApi {
  private readonly http = inject(HttpClient);

  getDojos(): Observable<Dojo[]> {
    // Ruta relativa para que funcione aunque la web se publique en una subcarpeta.
    return this.http.get<Dojo[]>('data/dojos.json');
  }
}
