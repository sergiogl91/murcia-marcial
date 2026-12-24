import { Injectable } from '@nestjs/common';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import type { Dojo } from './dojo.js';

// Es el mismo archivo que usa la web, para no mantener los dojos en dos sitios.
const DOJOS_FILE = join(import.meta.dirname, '../../../public/data/dojos.json');

@Injectable()
export class DojosService {
  private readonly dojos = JSON.parse(readFileSync(DOJOS_FILE, 'utf8')) as Dojo[];

  findAll(): Dojo[] {
    return this.dojos;
  }

  findOne(id: string): Dojo | undefined {
    return this.dojos.find((dojo) => dojo.id === id);
  }
}
