import { INestApplication } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import request from 'supertest';
import { App } from 'supertest/types.js';
import { AppModule } from './app.module.js';
import { setupDocs } from './docs.js';

describe('documentación', () => {
  let app: INestApplication<App>;

  beforeEach(async () => {
    const testingModule = await Test.createTestingModule({ imports: [AppModule] }).compile();
    app = testingModule.createNestApplication();
    setupDocs(app);
    await app.init();
  });

  afterEach(async () => {
    await app.close();
  });

  it('recoge las rutas de la API y el 404 de la ficha', async () => {
    const response = await request(app.getHttpServer()).get('/docs-json').expect(200);
    const { paths } = response.body as {
      paths: Record<string, { get: { responses: Record<string, unknown> } }>;
    };

    expect(Object.keys(paths).sort()).toEqual(['/dojos', '/dojos/{id}', '/health']);
    expect(Object.keys(paths['/dojos/{id}'].get.responses)).toEqual(['200', '404']);
  });
});
