import { ApiProperty } from '@nestjs/swagger';
import { Transform } from 'class-transformer';
import {
  IsDefined,
  IsEnum,
  IsInt,
  IsNotEmpty,
  IsNumber,
  IsPositive,
  IsString,
  MaxLength,
} from 'class-validator';

export class CreateProgramaDto {
  @ApiProperty()
  @IsDefined({ message: 'El campo idNivelAcademico debe estar definido' })
  @IsInt({ message: 'El campo idNivelAcademico debe ser entero' })
  @IsPositive({ message: 'El campo idNivelAcademico debe ser positivo' })
  idNivelAcademico: number;

  @ApiProperty()
  @IsNotEmpty({ message: 'El campo nombre no debe ser vacío' })
  @IsString({ message: 'El campo nombre debe ser de tipo cadena' })
  @MaxLength(100, {
    message: 'El campo nombre no debe ser mayor a 100 caracteres',
  })
  @Transform(({ value }) => value.trim())
  nombre: string;

  @ApiProperty()
  @IsNotEmpty({ message: 'El campo descripcion no debe ser vacío' })
  @IsString({ message: 'El campo descripcion debe ser de tipo cadena' })
  @MaxLength(2000, {
    message: 'El campo descripcion no debe ser mayor a 2000 caracteres',
  })
  @Transform(({ value }) => value.trim())
  descripcion: string;

  @ApiProperty()
  @IsDefined({ message: 'El campo version debe estar definido' })
  @IsInt({ message: 'El campo version debe ser entero' })
  @IsPositive({ message: 'El campo version debe ser positivo' })
  version: number;

  @ApiProperty()
  @IsDefined({ message: 'El campo duracionMeses debe estar definido' })
  @IsInt({ message: 'El campo duracionMeses debe ser entero' })
  @IsPositive({ message: 'El campo duracionMeses debe ser positivo' })
  duracionMeses: number;

  @ApiProperty()
  @IsDefined({ message: 'El campo costo debe estar definido' })
  @IsNumber(
    { maxDecimalPlaces: 2 },
    { message: 'El campo costo debe ser un número con máximo 2 decimales' },
  )
  @IsPositive({ message: 'El campo costo debe ser positivo' })
  costo: number;

  @ApiProperty()
  @IsNotEmpty({ message: 'El campo fechaInicio no debe ser vacío' })
  @IsString({ message: 'El campo fechaInicio debe ser una fecha válida' })
  fechaInicio: string;

  @ApiProperty({
    enum: ['En Planificación', 'En curso', 'Finalizado'],
  })
  @IsNotEmpty({ message: 'El campo estado no debe ser vacío' })
  @IsEnum(['En Planificación', 'En curso', 'Finalizado'], {
    message:
      'El campo estado debe ser: En Planificación, En curso o Finalizado',
  })
  estado: string;
}
