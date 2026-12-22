import { Component, computed, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { MartialArt, Municipality, Weekday } from '../dojo';
import { DojoApi } from '../dojo-api';
import { DojoCard } from '../dojo-card/dojo-card';
import { DojoFilters } from '../dojo-filters/dojo-filters';
import { filterDojos } from '../filter-dojos';

@Component({
  imports: [DojoCard, DojoFilters],
  selector: 'app-dojo-search',
  styleUrl: './dojo-search.scss',
  templateUrl: './dojo-search.html',
})
export class DojoSearch {
  private readonly dojoApi = inject(DojoApi);
  private readonly dojos = toSignal(this.dojoApi.getDojos(), { initialValue: [] });

  protected readonly art = signal<MartialArt | null>(null);
  protected readonly municipality = signal<Municipality | null>(null);
  protected readonly age = signal<number | null>(null);
  protected readonly day = signal<Weekday | null>(null);

  protected readonly results = computed(() =>
    filterDojos(this.dojos(), {
      art: this.art(),
      municipality: this.municipality(),
      age: this.age(),
      day: this.day(),
    }),
  );
}
