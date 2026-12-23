import { Municipality } from '../dojo';

interface MunicipalityLocation {
  coordinates: [latitude: number, longitude: number];
  // Píxeles que se aparta el marcador: Murcia y sus vecinos están tan cerca que se taparían.
  offset?: [x: number, y: number];
}

export const MUNICIPALITY_LOCATIONS: Record<Municipality, MunicipalityLocation> = {
  Águilas: { coordinates: [37.406, -1.583] },
  Alcantarilla: { coordinates: [37.969, -1.217], offset: [-10, 10] },
  'Caravaca de la Cruz': { coordinates: [38.106, -1.863] },
  Cartagena: { coordinates: [37.606, -0.986] },
  Ceutí: { coordinates: [38.079, -1.272], offset: [-21, 1] },
  Cieza: { coordinates: [38.239, -1.418], offset: [-8, -6] },
  Lorca: { coordinates: [37.671, -1.7] },
  Lorquí: { coordinates: [38.082, -1.253], offset: [-7, -25] },
  'Molina de Segura': { coordinates: [38.054, -1.213], offset: [10, -10] },
  Murcia: { coordinates: [37.992, -1.131], offset: [12, 4] },
  'San Javier': { coordinates: [37.806, -0.837] },
  Yecla: { coordinates: [38.614, -1.115] },
};
