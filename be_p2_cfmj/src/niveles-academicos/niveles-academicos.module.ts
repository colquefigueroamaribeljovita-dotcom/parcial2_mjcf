import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { NivelAcademico } from './entities/niveles-academico.entity';
import { NivelesAcademicosController } from './niveles-academicos.controller';
import { NivelesAcademicosService } from './niveles-academicos.service';

@Module({
  imports: [TypeOrmModule.forFeature([NivelAcademico])],
  controllers: [NivelesAcademicosController],
  providers: [NivelesAcademicosService],
})
export class NivelesAcademicosModule {}
