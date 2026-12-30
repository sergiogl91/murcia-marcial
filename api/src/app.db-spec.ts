import { INestApplication } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import request from 'supertest';
import { App } from 'supertest/types.js';
import { AppModule } from './app.module.js';
import { setupDocs } from './docs.js';
import type { Dojo } from './dojos/dojo.js';

// Monta la API entera contra la base de datos de verdad. Solo lee: no cambia ningún dato.
describe('API con base de datos', () => {
  let app: INestApplication<App>;

  beforeAll(async () => {
    const testingModule = await Test.createTestingModule({ imports: [AppModule] }).compile();
    app = testingModule.createNestApplication();
    setupDocs(app);
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  it('devuelve los mismos dojos que usa la web', async () => {
    const file = join(import.meta.dirname, '../../public/data/dojos.json');
    const expected = JSON.parse(await readFile(file, 'utf8')) as { classes: object[] }[];

    const response = await request(app.getHttpServer()).get('/dojos').expect(200);
    const received = response.body as Dojo[];

    expect(received).toHaveLength(expected.length);
    for (const dojo of expected) {
      // La API añade el id de cada clase, que en el archivo no existe.
      const classes = dojo.classes.map((item) => ({ ...item, id: expect.any(Number) as number }));
      expect(received).toContainEqual({ ...dojo, classes });
    }
  });

  it('devuelve un dojo por su id', async () => {
    const response = await request(app.getHttpServer()).get('/dojos/grulla-gris').expect(200);

    expect((response.body as Dojo).name).toBe('Dojo Grulla Gris');
  });

  it('responde 404 si el dojo no existe', async () => {
    await request(app.getHttpServer()).get('/dojos/no-existe').expect(404);
  });

  it('documenta todas las rutas', async () => {
    const response = await request(app.getHttpServer()).get('/docs-json').expect(200);
    const { paths } = response.body as { paths: Record<string, unknown> };

    expect(Object.keys(paths).sort()).toEqual(['/dojos', '/dojos/{id}', '/health']);
  });
});
