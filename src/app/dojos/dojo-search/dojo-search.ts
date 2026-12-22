import { Component, computed, inject, input } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { MatButton } from '@angular/material/button';
import { Router } from '@angular/router';
import { MARTIAL_ARTS, MartialArt, MUNICIPALITIES, Municipality, Weekday, WEEKDAYS } from '../dojo';
import { DojoApi } from '../dojo-api';
import { DojoCard } from '../dojo-card/dojo-card';
import { DojoFilters } from '../dojo-filters/dojo-filters';
import { DojoCriteria, filterDojos } from '../filter-dojos';

// Cualquiera puede escribir lo que quiera en la URL: lo que no reconocemos se ignora.
const oneOf =
  <T>(options: readonly T[]) =>
  (value: unknown): T | null =>
    options.find((option) => option === value) ?? null;

const toAge = (value: unknown): number | null =>
  typeof value === 'string' && /^\d+$/.test(value) ? Number(value) : null;

@Component({
  imports: [DojoCard, DojoFilters, MatButton],
  selector: 'app-dojo-search',
  styleUrl: './dojo-search.scss',
  templateUrl: './dojo-search.html',
})
export class DojoSearch {
  private readonly dojoApi = inject(DojoApi);
  private readonly router = inject(Router);

  protected readonly dojos = rxResource({ stream: () => this.dojoApi.getDojos() });

  // El router los rellena con los parámetros de la URL que se llaman igual.
  readonly art = input<MartialArt | null, unknown>(null, { transform: oneOf(MARTIAL_ARTS) });
  readonly municipality = input<Municipality | null, unknown>(null, {
    transform: oneOf(MUNICIPALITIES),
  });
  readonly age = input<number | null, unknown>(null, { transform: toAge });
  readonly day = input<Weekday | null, unknown>(null, { transform: oneOf(WEEKDAYS) });

  protected readonly results = computed(() =>
    filterDojos(this.dojos.hasValue() ? this.dojos.value() : [], {
      art: this.art(),
      municipality: this.municipality(),
      age: this.age(),
      day: this.day(),
    }),
  );

  protected updateUrl(changes: Partial<DojoCriteria>): void {
    this.router.navigate([], {
      queryParams: changes,
      queryParamsHandling: 'merge',
      // Sin esto, cada tecla en la edad obligaría a pulsar "atrás" una vez más.
      replaceUrl: true,
    });
  }

  protected clearFilters(): void {
    this.updateUrl({ art: null, municipality: null, age: null, day: null });
  }
}
