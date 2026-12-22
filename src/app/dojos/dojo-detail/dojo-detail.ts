import { Component, computed, inject, input } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { MatButton } from '@angular/material/button';
import { RouterLink } from '@angular/router';
import { AgeRangePipe } from '../age-range-pipe';
import { DojoApi } from '../dojo-api';
import { weeklySchedule } from '../weekly-schedule';

@Component({
  imports: [AgeRangePipe, MatButton, RouterLink],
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

  protected readonly schedule = computed(() =>
    // value() lanza un error si la carga ha fallado, por eso se pregunta antes.
    this.dojo.hasValue() ? weeklySchedule(this.dojo.value().classes) : [],
  );
}
