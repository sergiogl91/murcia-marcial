import { Controller, Get, NotFoundException, Param } from '@nestjs/common';
import {
  ApiNotFoundResponse,
  ApiOkResponse,
  ApiOperation,
  ApiParam,
  ApiTags,
} from '@nestjs/swagger';
import { Dojo } from './dojo.js';
import { DojosService } from './dojos.service.js';

@ApiTags('Dojos')
@Controller('dojos')
export class DojosController {
  constructor(private readonly dojosService: DojosService) {}

  @Get()
  @ApiOperation({ summary: 'Lista todos los dojos' })
  @ApiOkResponse({ type: [Dojo] })
  findAll(): Promise<Dojo[]> {
    return this.dojosService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Devuelve un dojo con sus clases' })
  @ApiParam({ name: 'id', example: 'grulla-gris' })
  @ApiOkResponse({ type: Dojo })
  @ApiNotFoundResponse({ description: 'No existe ningún dojo con ese identificador' })
  async findOne(@Param('id') id: string): Promise<Dojo> {
    const dojo = await this.dojosService.findOne(id);
    if (!dojo) {
      throw new NotFoundException('No existe ningún dojo con ese identificador');
    }
    return dojo;
  }
}
