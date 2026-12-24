import { Module } from '@nestjs/common';
import { DojosModule } from './dojos/dojos.module.js';
import { HealthController } from './health/health.controller.js';

@Module({
  imports: [DojosModule],
  controllers: [HealthController],
})
export class AppModule {}
