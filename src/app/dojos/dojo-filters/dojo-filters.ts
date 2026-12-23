import { Component, model } from '@angular/core';
import {
  MARTIAL_ARTS,
  MartialArt,
  MUNICIPALITIES,
  Municipality,
  Weekday,
  weekdayLetter,
  WEEKDAYS,
} from '../dojo';
import { manyOf, toggle } from '../selection';

@Component({
  selector: 'app-dojo-filters',
  styleUrl: './dojo-filters.scss',
  templateUrl: './dojo-filters.html',
})
export class DojoFilters {
  readonly art = model.required<MartialArt[]>();
  readonly municipality = model.required<Municipality[]>();
  readonly age = model.required<number | null>();
  readonly day = model.required<Weekday[]>();

  protected readonly arts = MARTIAL_ARTS;
  protected readonly municipalities = MUNICIPALITIES;
  protected readonly weekdays = WEEKDAYS;

  protected readonly toArts = manyOf(MARTIAL_ARTS);
  protected readonly toMunicipalities = manyOf(MUNICIPALITIES);
  protected readonly weekdayLetter = weekdayLetter;

  protected toggleDay(day: Weekday): void {
    this.day.update((days) => toggle(days, day));
  }

  protected setAge(text: string): void {
    this.age.set(text === '' ? null : Number(text));
  }
}
