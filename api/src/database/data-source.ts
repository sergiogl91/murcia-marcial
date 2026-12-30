import { join } from 'node:path';
import { DataSource } from 'typeorm';
import { Dojo, DojoClass } from '../dojos/dojo.js';

// Lo usan los comandos de migraciones, que funcionan sin arrancar la API.
export default new DataSource({
  type: 'postgres',
  url: process.env.DATABASE_URL,
  entities: [Dojo, DojoClass],
  migrations: [join(import.meta.dirname, 'migrations/*.js')],
});
