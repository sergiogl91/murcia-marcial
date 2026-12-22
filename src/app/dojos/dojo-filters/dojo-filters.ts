import { Component, model } from '@angular/core';
import { MARTIAL_ARTS, MartialArt, MUNICIPALITIES, Municipality, Weekday, WEEKDAYS } from '../dojo';
import { oneOf } from '../one-of';

@Component({
  selector: 'app-dojo-filters',
  styleUrl: './dojo-filters.scss',
  templateUrl: './dojo-filters.html',
})
export class DojoFilters {
  readonly art = model.required<MartialArt | null>();
  readonly municipality = model.required<Municipality | null>();
  readonly age = model.required<number | null>();
  readonly day = model.required<Weekday | null>();

  protected readonly arts = MARTIAL_ARTS;
  protected readonly municipalities = MUNICIPALITIES;
  protected readonly weekdays = WEEKDAYS;

  protected readonly toArt = oneOf(MARTIAL_ARTS);
  protected readonly toMunicipality = oneOf(MUNICIPALITIES);
  protected readonly toWeekday = oneOf(WEEKDAYS);

  protected setAge(text: string): void {
    this.age.set(text === '' ? null : Number(text));
  }
}
