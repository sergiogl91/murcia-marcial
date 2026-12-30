import { ApiProperty } from '@nestjs/swagger';
import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  OneToMany,
  PrimaryColumn,
  PrimaryGeneratedColumn,
  type Relation,
} from 'typeorm';

// PostgreSQL devuelve las horas con segundos (17:30:00) y la web espera 17:30.
const withoutSeconds = {
  to: (time: string) => time,
  from: (time: string) => time.slice(0, 5),
};

// Son clases y no interfaces porque las interfaces desaparecen al compilar, y la
// documentación y TypeORM necesitan leer los campos con la API ya en marcha.
@Entity('dojo_classes')
export class DojoClass {
  @ApiProperty({ example: 1 })
  @PrimaryGeneratedColumn('identity')
  id: number;

  @ManyToOne(() => Dojo, (dojo) => dojo.classes, { nullable: false })
  @JoinColumn({ name: 'dojo_id' })
  dojo: Relation<Dojo>;

  @ApiProperty({ example: 'Hapkido' })
  @Column('text')
  art: string;

  @ApiProperty({ example: 'Martes' })
  @Column('text')
  day: string;

  @ApiProperty({ example: '17:30' })
  @Column('time', { name: 'start_time', transformer: withoutSeconds })
  startTime: string;

  @ApiProperty({ example: '18:30' })
  @Column('time', { name: 'end_time', transformer: withoutSeconds })
  endTime: string;

  @ApiProperty({ example: 6 })
  @Column('integer', { name: 'min_age' })
  minAge: number;

  @ApiProperty({
    type: Number,
    nullable: true,
    example: 12,
    description: 'null si no hay edad máxima',
  })
  @Column('integer', { name: 'max_age', nullable: true })
  maxAge: number | null;
}

@Entity('dojos')
export class Dojo {
  // Es un texto y no un número porque ya forma parte de las direcciones de la web.
  @ApiProperty({ example: 'grulla-gris' })
  @PrimaryColumn('text')
  id: string;

  @ApiProperty({ example: 'Dojo Grulla Gris' })
  @Column('text')
  name: string;

  @ApiProperty({ example: 'Murcia' })
  @Column('text')
  municipality: string;

  @ApiProperty({ example: 'Hapkido para todas las edades.' })
  @Column('text')
  description: string;

  @ApiProperty({ type: [DojoClass] })
  @OneToMany(() => DojoClass, (dojoClass) => dojoClass.dojo, { cascade: ['insert'] })
  classes: DojoClass[];
}
