import { Component, model } from '@angular/core';
import { MatButton } from '@angular/material/button';
import { MatFormField, MatLabel } from '@angular/material/form-field';
import { MatInput } from '@angular/material/input';
import { MatOption, MatSelect } from '@angular/material/select';
import { MARTIAL_ARTS, MartialArt, MUNICIPALITIES, Municipality, Weekday, WEEKDAYS } from '../dojo';

@Component({
  imports: [MatButton, MatFormField, MatInput, MatLabel, MatOption, MatSelect],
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

  protected setAge(text: string): void {
    this.age.set(text === '' ? null : Number(text));
  }

  protected clear(): void {
    this.art.set(null);
    this.municipality.set(null);
    this.age.set(null);
    this.day.set(null);
  }
}
