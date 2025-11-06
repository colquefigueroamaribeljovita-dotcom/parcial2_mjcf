import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { NivelesAcademicosModule } from './niveles-academicos/niveles-academicos.module';
import { ProgramasModule } from './programas/programas.module';

@Module({
  imports: [
    ConfigModule.forRoot(),
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: process.env.DB_HOST || 'localhost',
      port: parseInt(process.env.DB_PORT || '5432'),
      username: process.env.DB_USERNAME || 'usrparcial2',
      password: process.env.DB_PASSWORD || 'P4rc14L2-2025',
      database: process.env.DB_NAME || 'parcial2_cfmj',
      entities: [__dirname + '/**/*.entity{.ts,.js}'],
      synchronize: true,
      autoLoadEntities: true,
    }),
    NivelesAcademicosModule,
    ProgramasModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
