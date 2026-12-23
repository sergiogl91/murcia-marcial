import { Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ART_ILLUSTRATIONS } from '../art-illustrations';
import { artsOf } from '../class-summary';
import { Dojo, weekdayLetter, WEEKDAYS } from '../dojo';
import { DojoTags } from '../dojo-tags/dojo-tags';

@Component({
  imports: [DojoTags, RouterLink],
  selector: 'app-dojo-card',
  styleUrl: './dojo-card.scss',
  templateUrl: './dojo-card.html',
})
export class DojoCard {
  readonly dojo = input.required<Dojo>();

  protected readonly illustrations = ART_ILLUSTRATIONS;
  protected readonly arts = computed(() => artsOf(this.dojo().classes));

  protected readonly days = computed(() =>
    WEEKDAYS.map((name) => ({
      name,
      letter: weekdayLetter(name),
      hasClass: this.dojo().classes.some((c) => c.day === name),
    })),
  );
  protected readonly classDays = computed(() =>
    this.days()
      .filter((day) => day.hasClass)
      .map((day) => day.name)
      .join(', '),
  );
}
