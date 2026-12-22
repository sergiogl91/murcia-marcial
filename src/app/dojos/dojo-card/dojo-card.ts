import { Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AgeRangePipe } from '../age-range-pipe';
import { ART_ILLUSTRATIONS } from '../art-illustrations';
import { Dojo, WEEKDAYS } from '../dojo';

@Component({
  imports: [AgeRangePipe, RouterLink],
  selector: 'app-dojo-card',
  styleUrl: './dojo-card.scss',
  templateUrl: './dojo-card.html',
})
export class DojoCard {
  readonly dojo = input.required<Dojo>();

  protected readonly illustrations = ART_ILLUSTRATIONS;
  protected readonly arts = computed(() => [...new Set(this.dojo().classes.map((c) => c.art))]);

  protected readonly days = computed(() =>
    WEEKDAYS.map((name) => ({
      name,
      // En los calendarios en español, X es miércoles: la M ya es martes.
      letter: name === 'Miércoles' ? 'X' : name[0],
      hasClass: this.dojo().classes.some((c) => c.day === name),
    })),
  );
  protected readonly classDays = computed(() =>
    this.days()
      .filter((day) => day.hasClass)
      .map((day) => day.name)
      .join(', '),
  );

  protected readonly ages = computed(() => {
    const maxAges = this.dojo().classes.map((c) => c.maxAge);
    return {
      minAge: Math.min(...this.dojo().classes.map((c) => c.minAge)),
      // Basta una clase sin edad máxima para que el dojo no la tenga.
      maxAge: maxAges.includes(null) ? null : Math.max(...maxAges.map(Number)),
    };
  });
}
