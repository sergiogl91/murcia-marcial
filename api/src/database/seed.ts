import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { Dojo } from '../dojos/dojo.js';
import dataSource from './data-source.js';

// Es el mismo archivo que usa la web, para no mantener los dojos en dos sitios.
const DOJOS_FILE = join(import.meta.dirname, '../../../public/data/dojos.json');

const dojos = JSON.parse(await readFile(DOJOS_FILE, 'utf8')) as Dojo[];

await dataSource.initialize();
try {
  // En una transacción: o entran todos los dojos o no entra ninguno.
  const added = await dataSource.transaction(async (manager) => {
    const saved = await manager.find(Dojo, { select: { id: true } });
    const savedIds = new Set(saved.map((dojo) => dojo.id));
    // Los que ya están no se tocan, así se puede ejecutar varias veces sin duplicar clases.
    const missing = dojos.filter((dojo) => !savedIds.has(dojo.id));
    await manager.save(Dojo, missing);
    return missing.length;
  });
  console.log(`Dojos añadidos: ${added}. Ya estaban: ${dojos.length - added}.`);
} finally {
  await dataSource.destroy();
}
