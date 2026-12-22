import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AgeRangePipe } from '../age-range-pipe';
import { Dojo } from '../dojo';

@Component({
  imports: [AgeRangePipe, RouterLink],
  selector: 'app-dojo-card',
  styleUrl: './dojo-card.scss',
  templateUrl: './dojo-card.html',
})
export class DojoCard {
  readonly dojo = input.required<Dojo>();
}
