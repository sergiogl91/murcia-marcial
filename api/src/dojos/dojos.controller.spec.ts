import { INestApplication } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import request from 'supertest';
import { App } from 'supertest/types.js';
import type { Dojo } from './dojo.js';
import { DojosModule } from './dojos.module.js';
import { DojosService } from './dojos.service.js';

const dojo: Dojo = {
  id: 'dojo-de-prueba',
  name: 'Dojo de Prueba',
  municipality: 'Murcia',
  description: 'Solo existe en este test.',
  classes: [],
};

describe('/dojos', () => {
  let app: INestApplication<App>;

  beforeEach(async () => {
    // Con un servicio falso, el test no depende de los dojos que haya en el archivo.
    const testingModule = await Test.createTestingModule({ imports: [DojosModule] })
      .overrideProvider(DojosService)
      .useValue({
        findAll: () => [dojo],
        findOne: (id: string) => (id === dojo.id ? dojo : undefined),
      })
      .compile();
    app = testingModule.createNestApplication();
    await app.init();
  });

  afterEach(async () => {
    await app.close();
  });

  it('devuelve el listado', async () => {
    await request(app.getHttpServer()).get('/dojos').expect(200).expect([dojo]);
  });

  it('devuelve un dojo por su id', async () => {
    await request(app.getHttpServer()).get('/dojos/dojo-de-prueba').expect(200).expect(dojo);
  });

  it('responde 404 si el dojo no existe', async () => {
    await request(app.getHttpServer()).get('/dojos/no-existe').expect(404);
  });
});
