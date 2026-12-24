import { Module } from '@nestjs/common';
import { DojosController } from './dojos.controller.js';
import { DojosService } from './dojos.service.js';

@Module({
  controllers: [DojosController],
  providers: [DojosService],
})
export class DojosModule {}
