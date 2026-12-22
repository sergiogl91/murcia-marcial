import { Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { DojoApi } from '../dojo-api';
import { DojoCard } from '../dojo-card/dojo-card';

@Component({
  imports: [DojoCard],
  selector: 'app-dojo-search',
  styleUrl: './dojo-search.scss',
  templateUrl: './dojo-search.html',
})
export class DojoSearch {
  private readonly dojoApi = inject(DojoApi);

  protected readonly dojos = toSignal(this.dojoApi.getDojos(), { initialValue: [] });
}
