import { Controller, Get, NotFoundException, Param } from '@nestjs/common';
import type { Dojo } from './dojo.js';
import { DojosService } from './dojos.service.js';

@Controller('dojos')
export class DojosController {
  constructor(private readonly dojosService: DojosService) {}

  @Get()
  findAll(): Dojo[] {
    return this.dojosService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string): Dojo {
    const dojo = this.dojosService.findOne(id);
    if (!dojo) {
      throw new NotFoundException('No existe ningún dojo con ese identificador');
    }
    return dojo;
  }
}
