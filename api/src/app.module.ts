import { Module } from '@nestjs/common';
import { DatabaseModule } from './database/database.module.js';
import { DojosModule } from './dojos/dojos.module.js';
import { HealthController } from './health/health.controller.js';

@Module({
  imports: [DatabaseModule, DojosModule],
  controllers: [HealthController],
})
export class AppModule {}
