import { Pipe, PipeTransform } from '@angular/core';
import { DojoClass } from './dojo';

@Pipe({ name: 'ageRange' })
export class AgeRangePipe implements PipeTransform {
  transform({ minAge, maxAge }: Pick<DojoClass, 'minAge' | 'maxAge'>): string {
    return maxAge === null ? `Desde ${minAge} años` : `De ${minAge} a ${maxAge} años`;
  }
}
