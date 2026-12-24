import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';

const app = await NestFactory.create(AppModule);
// El alojamiento decide el puerto y lo pasa en PORT; en local se usa el 3000.
await app.listen(process.env.PORT ?? 3000);
