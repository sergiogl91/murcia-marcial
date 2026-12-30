import { INestApplication, Module } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import request from 'supertest';
import { App } from 'supertest/types.js';
import { AppModule } from '../app.module.js';
import { DatabaseModule } from '../database/database.module.js';

// Estos tests no usan datos: así funcionan sin tener la base de datos encendida.
@Module({})
class NoDatabaseModule {}

describe('GET /health', () => {
  let app: INestApplication<App>;

  beforeEach(async () => {
    // Se monta la app entera para probar también que el módulo registra el controlador.
    const testingModule = await Test.createTestingModule({ imports: [AppModule] })
      .overrideModule(DatabaseModule)
      .useModule(NoDatabaseModule)
      .compile();
    app = testingModule.createNestApplication();
    await app.init();
  });

  afterEach(async () => {
    await app.close();
  });

  it('responde que la API está viva', async () => {
    await request(app.getHttpServer()).get('/health').expect(200).expect({ status: 'ok' });
  });
});
