import { MartialArt } from './dojo';

interface Country {
  name: string;
  icon: string;
}

const JAPAN: Country = { name: 'Japón', icon: 'illustrations/origin-japan.svg' };
const KOREA: Country = { name: 'Corea', icon: 'illustrations/origin-korea.svg' };
const BRAZIL: Country = { name: 'Brasil', icon: 'illustrations/origin-brazil.svg' };

export const ART_ORIGINS: Record<MartialArt, Country> = {
  Aikido: JAPAN,
  Hapkido: KOREA,
  'Jiu-jitsu brasileño': BRAZIL,
  Judo: JAPAN,
  Kárate: JAPAN,
  Kickboxing: JAPAN,
  Taekwondo: KOREA,
};
