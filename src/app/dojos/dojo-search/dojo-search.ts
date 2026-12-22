import { Component } from '@angular/core';
import { Dojo } from '../dojo';
import { DojoCard } from '../dojo-card/dojo-card';

@Component({
  imports: [DojoCard],
  selector: 'app-dojo-search',
  styleUrl: './dojo-search.scss',
  templateUrl: './dojo-search.html',
})
export class DojoSearch {
  // Provisional: en el paso 4 se cargan los 15 desde dojos.json.
  protected readonly dojos: Dojo[] = [
    {
      id: 'grulla-gris',
      name: 'Dojo Grulla Gris',
      municipality: 'Murcia',
      description: 'Hapkido para todas las edades, con grupos pequeños y mucho trabajo de caídas.',
      classes: [
        {
          art: 'Hapkido',
          day: 'Martes',
          startTime: '17:30',
          endTime: '18:30',
          minAge: 6,
          maxAge: 12,
        },
        {
          art: 'Hapkido',
          day: 'Martes',
          startTime: '20:00',
          endTime: '21:30',
          minAge: 16,
          maxAge: null,
        },
      ],
    },
    {
      id: 'marea-alta',
      name: 'Dojo Marea Alta',
      municipality: 'Cartagena',
      description: 'Judo para familias: los peques y los mayores entrenan la misma tarde.',
      classes: [
        { art: 'Judo', day: 'Lunes', startTime: '17:30', endTime: '18:30', minAge: 5, maxAge: 11 },
        {
          art: 'Judo',
          day: 'Lunes',
          startTime: '18:45',
          endTime: '20:00',
          minAge: 12,
          maxAge: null,
        },
      ],
    },
    {
      id: 'torre-del-tigre',
      name: 'Torre del Tigre',
      municipality: 'Lorca',
      description: 'Kickboxing y jiu-jitsu brasileño bajo el mismo techo.',
      classes: [
        {
          art: 'Kickboxing',
          day: 'Lunes',
          startTime: '20:00',
          endTime: '21:00',
          minAge: 16,
          maxAge: null,
        },
        {
          art: 'Jiu-jitsu brasileño',
          day: 'Martes',
          startTime: '20:00',
          endTime: '21:30',
          minAge: 16,
          maxAge: null,
        },
      ],
    },
  ];
}
