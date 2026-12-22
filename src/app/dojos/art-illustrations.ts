import { MartialArt } from './dojo';

// Al ser un Record, TypeScript avisa si se añade un arte marcial y falta su dibujo.
export const ART_ILLUSTRATIONS: Record<MartialArt, string> = {
  Aikido: 'illustrations/aikido.svg',
  Hapkido: 'illustrations/hapkido.svg',
  'Jiu-jitsu brasileño': 'illustrations/jiu-jitsu.svg',
  Judo: 'illustrations/judo.svg',
  Kárate: 'illustrations/karate.svg',
  Kickboxing: 'illustrations/kickboxing.svg',
  Taekwondo: 'illustrations/taekwondo.svg',
};
