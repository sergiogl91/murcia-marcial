import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Dojo } from '../dojo';

@Component({
  imports: [RouterLink],
  selector: 'app-dojo-card',
  styleUrl: './dojo-card.scss',
  templateUrl: './dojo-card.html',
})
export class DojoCard {
  readonly dojo = input.required<Dojo>();
}
