import { Component, computed, input } from '@angular/core';
import { AgeRangePipe } from '../age-range-pipe';
import { ART_ORIGINS } from '../art-origins';
import { agesOf, artsOf } from '../class-summary';
import { Dojo } from '../dojo';

@Component({
  imports: [AgeRangePipe],
  selector: 'app-dojo-tags',
  styleUrl: './dojo-tags.scss',
  templateUrl: './dojo-tags.html',
})
export class DojoTags {
  readonly classes = input.required<Dojo['classes']>();

  protected readonly arts = computed(() => artsOf(this.classes()));
  protected readonly ages = computed(() => agesOf(this.classes()));
  // Dos artes del mismo país dan una sola etiqueta.
  protected readonly origins = computed(() => [
    ...new Set(this.arts().map((art) => ART_ORIGINS[art])),
  ]);
}
