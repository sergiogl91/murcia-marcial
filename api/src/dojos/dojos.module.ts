import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Dojo, DojoClass } from './dojo.js';
import { DojosController } from './dojos.controller.js';
import { DojosService } from './dojos.service.js';

@Module({
  imports: [TypeOrmModule.forFeature([Dojo, DojoClass])],
  controllers: [DojosController],
  providers: [DojosService],
})
export class DojosModule {}
