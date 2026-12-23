import {
  afterNextRender,
  Component,
  DestroyRef,
  effect,
  ElementRef,
  inject,
  input,
  model,
  viewChild,
  ViewEncapsulation,
} from '@angular/core';
import * as leaflet from 'leaflet';
import { Dojo, MUNICIPALITIES, Municipality } from '../dojo';
import { toggle } from '../selection';
import { MUNICIPALITY_LOCATIONS } from './municipality-locations';

const MARKER_SIZE = 32;

@Component({
  // Leaflet crea su propio HTML y los estilos encapsulados de Angular no le llegarían.
  encapsulation: ViewEncapsulation.None,
  selector: 'app-dojo-map',
  styleUrl: './dojo-map.scss',
  template: `<div #container role="region" aria-label="Mapa de dojos por municipio"></div>`,
})
export class DojoMap {
  readonly dojos = input.required<Dojo[]>();
  readonly municipality = model<Municipality[]>([]);

  private readonly container = viewChild.required<ElementRef<HTMLElement>>('container');
  private readonly buttons = new Map(
    MUNICIPALITIES.map((municipality) => [municipality, this.createButton(municipality)]),
  );

  constructor() {
    const destroyRef = inject(DestroyRef);

    // Leaflet necesita que su <div> ya exista en la página.
    afterNextRender(() => {
      const map = this.createMap();
      destroyRef.onDestroy(() => map.remove());
    });

    effect(() => this.updateButtons());
  }

  private createMap(): leaflet.Map {
    const map = leaflet.map(this.container().nativeElement, {
      // Con la rueda se quiere bajar por la página, no hacer zoom sin querer.
      scrollWheelZoom: false,
      zoomControl: false,
    });
    // Se ve la región entera, tenga el mapa el tamaño que tenga.
    map.fitBounds(
      Object.values(MUNICIPALITY_LOCATIONS).map(({ coordinates }) => coordinates),
      { padding: [MARKER_SIZE, MARKER_SIZE] },
    );
    leaflet.control.zoom({ zoomInTitle: 'Acercar', zoomOutTitle: 'Alejar' }).addTo(map);
    leaflet
      .tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 19,
        // Obligatoria: https://operations.osmfoundation.org/policies/tiles/
        attribution:
          '© Colaboradores de <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
      })
      .addTo(map);

    for (const [municipality, button] of this.buttons) {
      const { coordinates, offset = [0, 0] } = MUNICIPALITY_LOCATIONS[municipality];
      const icon = leaflet.divIcon({
        className: 'dojo-marker',
        html: button,
        iconSize: [MARKER_SIZE, MARKER_SIZE],
        iconAnchor: [MARKER_SIZE / 2 - offset[0], MARKER_SIZE / 2 - offset[1]],
      });
      // El botón ya se encarga del clic y del teclado.
      leaflet.marker(coordinates, { icon, interactive: false, keyboard: false }).addTo(map);
    }

    return map;
  }

  private createButton(municipality: Municipality): HTMLButtonElement {
    const button = document.createElement('button');
    button.type = 'button';
    button.title = municipality;
    button.addEventListener('click', () =>
      this.municipality.update((current) => toggle(current, municipality)),
    );
    // Sin esto, un doble clic en el marcador también haría zoom.
    leaflet.DomEvent.disableClickPropagation(button);
    return button;
  }

  private updateButtons(): void {
    for (const [municipality, button] of this.buttons) {
      const count = this.dojos().filter((dojo) => dojo.municipality === municipality).length;
      button.hidden = count === 0;
      button.textContent = String(count);
      button.ariaLabel = `${municipality}: ${count} ${count === 1 ? 'dojo' : 'dojos'}`;
      button.ariaPressed = String(this.municipality().includes(municipality));
    }
  }
}
