import { Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AgeRangePipe } from '../age-range-pipe';
import { ART_ILLUSTRATIONS } from '../art-illustrations';
import { groupClasses } from '../class-groups';
import { Dojo } from '../dojo';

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
  protected readonly groups = computed(() =>
    groupClasses(this.dojo().classes).map((group) => ({
      ...group,
      shortDays: group.days.map((day) => day.slice(0, 3)).join(', '),
    })),
  );
}
