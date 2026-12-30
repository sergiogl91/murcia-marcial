import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
  imports: [
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule.forRoot()],
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        type: 'postgres' as const,
        // Lleva la contraseña dentro: por eso viene del entorno y no está en el código.
        url: config.getOrThrow<string>('DATABASE_URL'),
        autoLoadEntities: true,
        // Que TypeORM no cambie las tablas por su cuenta: podría borrar datos.
        synchronize: false,
        verboseRetryLog: true,
      }),
    }),
  ],
})
export class DatabaseModule {}
