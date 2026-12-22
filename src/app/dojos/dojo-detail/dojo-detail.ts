import { Component, computed, effect, inject, input } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { MatButton } from '@angular/material/button';
import { Title } from '@angular/platform-browser';
import { RouterLink } from '@angular/router';
import { AgeRangePipe } from '../age-range-pipe';
import { ART_ILLUSTRATIONS } from '../art-illustrations';
import { ART_ORIGINS } from '../art-origins';
import { agesOf, artsOf } from '../class-summary';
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

  protected readonly classes = computed(() =>
    // value() lanza un error si la carga ha fallado, por eso se pregunta antes.
    this.dojo.hasValue() ? this.dojo.value().classes : [],
  );
  protected readonly schedule = computed(() => weeklySchedule(this.classes()));
  protected readonly ages = computed(() => agesOf(this.classes()));
  protected readonly arts = computed(() => artsOf(this.classes()));
  // Dos artes del mismo país dan una sola etiqueta.
  protected readonly origins = computed(() => [
    ...new Set(this.arts().map((art) => ART_ORIGINS[art])),
  ]);

  protected readonly illustrations = ART_ILLUSTRATIONS;

  constructor() {
    const title = inject(Title);
    effect(() => {
      const name = this.dojo.hasValue() ? this.dojo.value().name : 'Ficha del dojo';
      title.setTitle(`${name} · Murcia Marcial`);
    });
  }
}
