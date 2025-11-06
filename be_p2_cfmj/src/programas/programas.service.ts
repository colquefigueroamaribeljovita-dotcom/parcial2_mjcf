import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateProgramaDto } from './dto/create-programa.dto';
import { UpdateProgramaDto } from './dto/update-programa.dto';
import { Programa } from './entities/programa.entity';

@Injectable()
export class ProgramasService {
  constructor(
    @InjectRepository(Programa)
    private programaRepository: Repository<Programa>,
  ) {}

  async create(createProgramaDto: CreateProgramaDto): Promise<Programa> {
    const existe = await this.programaRepository.findOneBy({
      nombre: createProgramaDto.nombre.trim(),
    });

    if (existe) {
      throw new ConflictException('El programa ya existe');
    }

    const programa = this.programaRepository.create(createProgramaDto);
    return this.programaRepository.save(programa);
  }

  async findAll(): Promise<Programa[]> {
    return this.programaRepository.find({
      relations: ['nivelAcademico'],
      order: { nivelAcademico: { nombre: 'ASC' }, nombre: 'ASC' },
    });
  }

  async findOne(id: number): Promise<Programa> {
    const programa = await this.programaRepository.findOne({
      where: { id },
      relations: ['nivelAcademico'],
    });
    if (!programa) {
      throw new NotFoundException(`El programa con ID ${id} no existe`);
    }
    return programa;
  }

  async update(
    id: number,
    updateProgramaDto: UpdateProgramaDto,
  ): Promise<Programa> {
    const programa = await this.findOne(id);
    const programaUpdate = Object.assign(programa, updateProgramaDto);
    return this.programaRepository.save(programaUpdate);
  }

  async remove(id: number): Promise<void> {
    const programa = await this.findOne(id);
    await this.programaRepository.softRemove(programa);
  }
}
