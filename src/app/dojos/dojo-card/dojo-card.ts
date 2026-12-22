import { Component, input } from '@angular/core';
import { Dojo } from '../dojo';

@Component({
  selector: 'app-dojo-card',
  styleUrl: './dojo-card.scss',
  templateUrl: './dojo-card.html',
})
export class DojoCard {
  readonly dojo = input.required<Dojo>();
}
