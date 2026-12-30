import { INestApplication } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import request from 'supertest';
import { App } from 'supertest/types.js';
import { corsOptions } from './cors.js';
import { HealthController } from './health/health.controller.js';

describe('CORS', () => {
  let app: INestApplication<App>;

  beforeEach(async () => {
    const testingModule = await Test.createTestingModule({
      controllers: [HealthController],
    }).compile();
    app = testingModule.createNestApplication();
    app.enableCors(corsOptions);
    await app.init();
  });

  afterEach(async () => {
    await app.close();
  });

  it('permite leer la API desde la web publicada', async () => {
    await request(app.getHttpServer())
      .get('/health')
      .set('Origin', 'https://sergiogl91.github.io')
      .expect('Access-Control-Allow-Origin', 'https://sergiogl91.github.io');
  });

  it('no da permiso a otras webs', async () => {
    const response = await request(app.getHttpServer())
      .get('/health')
      .set('Origin', 'https://otra-web.example');

    expect(response.headers).not.toHaveProperty('access-control-allow-origin');
  });
});
