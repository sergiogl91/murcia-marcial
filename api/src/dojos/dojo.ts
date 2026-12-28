import { ApiProperty } from '@nestjs/swagger';

// Son clases y no interfaces porque las interfaces desaparecen al compilar
// y la documentación se genera con la API ya en marcha.
export class DojoClass {
  @ApiProperty({ example: 'Hapkido' })
  art: string;

  @ApiProperty({ example: 'Martes' })
  day: string;

  @ApiProperty({ example: '17:30' })
  startTime: string;

  @ApiProperty({ example: '18:30' })
  endTime: string;

  @ApiProperty({ example: 6 })
  minAge: number;

  @ApiProperty({
    type: Number,
    nullable: true,
    example: 12,
    description: 'null si no hay edad máxima',
  })
  maxAge: number | null;
}

export class Dojo {
  @ApiProperty({ example: 'grulla-gris' })
  id: string;

  @ApiProperty({ example: 'Dojo Grulla Gris' })
  name: string;

  @ApiProperty({ example: 'Murcia' })
  municipality: string;

  @ApiProperty({ example: 'Hapkido para todas las edades.' })
  description: string;

  @ApiProperty({ type: [DojoClass] })
  classes: DojoClass[];
}
