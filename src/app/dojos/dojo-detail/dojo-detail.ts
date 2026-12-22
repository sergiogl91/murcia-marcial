import { Component, inject, input } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { MatButton } from '@angular/material/button';
import { RouterLink } from '@angular/router';
import { DojoApi } from '../dojo-api';

@Component({
  imports: [MatButton, RouterLink],
  selector: 'app-dojo-detail',
  styleUrl: './dojo-detail.scss',
  templateUrl: './dojo-detail.html',
})
export class DojoDetail {
  private readonly dojoApi = inject(DojoApi);

  // El router lo rellena con el :id de la ruta.
  readonly id = input.required<string>();

  protected readonly dojo = rxResource({
    params: () => this.id(),
    stream: ({ params: id }) => this.dojoApi.getDojo(id),
  });
}
