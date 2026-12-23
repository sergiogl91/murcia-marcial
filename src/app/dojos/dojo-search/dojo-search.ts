import { Component, computed, inject, input, signal } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { MatButton } from '@angular/material/button';
import { Router } from '@angular/router';
import { MARTIAL_ARTS, MartialArt, MUNICIPALITIES, Municipality, Weekday, WEEKDAYS } from '../dojo';
import { DojoApi } from '../dojo-api';
import { DojoCard } from '../dojo-card/dojo-card';
import { DojoFilters } from '../dojo-filters/dojo-filters';
import { DojoMap } from '../dojo-map/dojo-map';
import { DojoCriteria, filterDojos } from '../filter-dojos';
import { manyOf } from '../selection';

// Cualquiera puede escribir lo que quiera en la URL: lo que no reconocemos se ignora.
const toAge = (value: unknown): number | null =>
  typeof value === 'string' && /^\d+$/.test(value) ? Number(value) : null;

@Component({
  imports: [DojoCard, DojoFilters, DojoMap, MatButton],
  selector: 'app-dojo-search',
  styleUrl: './dojo-search.scss',
  templateUrl: './dojo-search.html',
})
export class DojoSearch {
  private readonly dojoApi = inject(DojoApi);
  private readonly router = inject(Router);

  protected readonly dojos = rxResource({ stream: () => this.dojoApi.getDojos() });

  // El router los rellena con los parámetros de la URL que se llaman igual.
  readonly art = input<MartialArt[], unknown>([], { transform: manyOf(MARTIAL_ARTS) });
  readonly municipality = input<Municipality[], unknown>([], {
    transform: manyOf(MUNICIPALITIES),
  });
  readonly age = input<number | null, unknown>(null, { transform: toAge });
  readonly day = input<Weekday[], unknown>([], { transform: manyOf(WEEKDAYS) });

  private readonly allDojos = computed(() => (this.dojos.hasValue() ? this.dojos.value() : []));
  private readonly criteria = computed<DojoCriteria>(() => ({
    art: this.art(),
    municipality: this.municipality(),
    age: this.age(),
    day: this.day(),
  }));

  protected readonly activeFilters = computed(
    () =>
      Object.values(this.criteria()).filter((value) =>
        Array.isArray(value) ? value.length > 0 : value !== null,
      ).length,
  );
  // Solo afecta al móvil: en pantallas anchas los filtros están siempre a la vista.
  protected readonly filtersOpen = signal(false);

  protected readonly results = computed(() => filterDojos(this.allDojos(), this.criteria()));

  protected readonly mapOpen = signal(false);
  // El mapa ignora los municipios elegidos: si no, al pulsar uno desaparecerían los demás.
  protected readonly mapDojos = computed(() =>
    filterDojos(this.allDojos(), { ...this.criteria(), municipality: [] }),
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
    this.updateUrl({ art: [], municipality: [], age: null, day: [] });
  }
}
