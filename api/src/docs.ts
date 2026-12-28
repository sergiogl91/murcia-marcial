import type { INestApplication } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

export function setupDocs(app: INestApplication): void {
  const config = new DocumentBuilder()
    .setTitle('API de Murcia Marcial')
    .setDescription('Demo de portfolio: los dojos son ficticios y los municipios, reales.')
    .setVersion('1.0')
    .build();

  SwaggerModule.setup('docs', app, () => SwaggerModule.createDocument(app, config));
}
