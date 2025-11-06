import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateNivelesAcademicoDto } from './dto/create-niveles-academico.dto';
import { UpdateNivelesAcademicoDto } from './dto/update-niveles-academico.dto';
import { NivelAcademico } from './entities/niveles-academico.entity';

@Injectable()
export class NivelesAcademicosService {
  constructor(
    @InjectRepository(NivelAcademico)
    private nivelAcademicoRepository: Repository<NivelAcademico>,
  ) {}

  async create(
    createNivelesAcademicoDto: CreateNivelesAcademicoDto,
  ): Promise<NivelAcademico> {
    const existe = await this.nivelAcademicoRepository.findOneBy({
      nombre: createNivelesAcademicoDto.nombre.trim(),
    });

    if (existe) {
      throw new ConflictException('El nivel académico ya existe');
    }

    return this.nivelAcademicoRepository.save({
      nombre: createNivelesAcademicoDto.nombre.trim(),
      descripcion: createNivelesAcademicoDto.descripcion?.trim(),
    });
  }

  async findAll(): Promise<NivelAcademico[]> {
    return this.nivelAcademicoRepository.find();
  }

  async findOne(id: number): Promise<NivelAcademico> {
    const nivelAcademico = await this.nivelAcademicoRepository.findOneBy({
      id,
    });
    if (!nivelAcademico) {
      throw new NotFoundException(
        `El nivel académico con ID ${id} no existe`,
      );
    }
    return nivelAcademico;
  }

  async update(
    id: number,
    updateNivelesAcademicoDto: UpdateNivelesAcademicoDto,
  ): Promise<NivelAcademico> {
    const nivelAcademico = await this.findOne(id);
    const nivelAcademicoUpdate = Object.assign(
      nivelAcademico,
      updateNivelesAcademicoDto,
    );
    return this.nivelAcademicoRepository.save(nivelAcademicoUpdate);
  }

  async remove(id: number): Promise<void> {
    const nivelAcademico = await this.findOne(id);
    await this.nivelAcademicoRepository.softRemove(nivelAcademico);
  }
}
