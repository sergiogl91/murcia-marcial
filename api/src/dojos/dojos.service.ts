import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import type { Repository } from 'typeorm';
import { Dojo } from './dojo.js';

@Injectable()
export class DojosService {
  constructor(@InjectRepository(Dojo) private readonly dojosRepository: Repository<Dojo>) {}

  findAll(): Promise<Dojo[]> {
    return this.dojosRepository.find({
      relations: { classes: true },
      // Sin un orden explícito, PostgreSQL puede devolver las filas en cualquiera.
      order: { name: 'ASC', classes: { id: 'ASC' } },
    });
  }

  findOne(id: string): Promise<Dojo | null> {
    return this.dojosRepository.findOne({
      where: { id },
      relations: { classes: true },
      order: { classes: { id: 'ASC' } },
    });
  }
}
