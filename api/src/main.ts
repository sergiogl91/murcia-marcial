import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';
import { corsOptions } from './cors.js';
import { setupDocs } from './docs.js';

const app = await NestFactory.create(AppModule);
app.enableCors(corsOptions);
setupDocs(app);
// El alojamiento decide el puerto y lo pasa en PORT; en local se usa el 3000.
await app.listen(process.env.PORT ?? 3000);
