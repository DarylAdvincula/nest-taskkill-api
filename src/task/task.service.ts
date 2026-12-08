import {
  BadRequestException,
  Injectable,
  NotFoundException
} from '@nestjs/common';
import { CreateTaskDto } from './dto/create-task.dto.js';
import { UpdateTaskDto } from './dto/update-task.dto.js';
import { InjectRepository } from '@nestjs/typeorm';
import { Task } from './entities/task.entity.js';
import {
  FindOptionsOrder,
  FindOptionsWhere,
  ILike,
  IsNull,
  Like,
  Not,
  Repository
} from 'typeorm';
import { TaskStatus } from './enums/task-status.enum.js';
import { PaginationResult } from '../common/interfaces/pagination.interface.js';
import { findPaginated } from '../common/helpers/pagination.helper.js';
import { QueryTaskDto } from './dto/query-task.dto.js';
import { escapeLike } from '../common/helpers/escaping.helper.js';
import { SortOrder } from '../common/enums/sort-order.enum.js';

@Injectable()
export class TaskService {
  constructor(
    @InjectRepository(Task)
    private readonly taskRepository: Repository<Task>,
  ) { }

  async create(createTaskDto: CreateTaskDto): Promise<Task> {
    const task = this.taskRepository.create(createTaskDto);
    return this.taskRepository.save(task);
  }

  async findAll(query: QueryTaskDto): Promise<PaginationResult<Task>> {
    const { search, status, archived, sortBy, order, page, limit } = query;
    const base: FindOptionsWhere<Task> = {
      archivedAt: archived ? Not(IsNull()) : IsNull(),
      ...(status && { status }),
    };
    const where: FindOptionsWhere<Task>[] = search
      ? [
        { ...base, title: ILike(`%${escapeLike(search)}%`) },
        { ...base, description: ILike(`%${escapeLike(search)}%`) },
      ]
      : [base];
    const sortOptions: FindOptionsOrder<Task> = { [sortBy]: order, id: SortOrder.ASC };
    return findPaginated<Task>(
      this.taskRepository,
      {
        page,
        limit,
        sortOptions,
        queryOptions: { where },
      }
    );
  }

  async findOne(id: number): Promise<Task> {
    const task = await this.taskRepository.findOneBy({ id });

    if (!task)
      throw new NotFoundException(`Task with ID ${id} not found.`);

    return task;
  }

  async update(id: number, updateTaskDto: UpdateTaskDto): Promise<Task> {
    const task = await this.taskRepository.preload({
      id,
      ...updateTaskDto,
    });

    if (!task)
      throw new NotFoundException(`Task with ID ${id} not found.`);

    return this.taskRepository.save(task);
  }

  async archive(id: number): Promise<Task> {
    const task = await this.findOne(id);

    if (task.archivedAt)
      throw new BadRequestException(`Task with ID ${id} is already in the archives.`);

    task.archivedAt = new Date();
    return this.taskRepository.save(task);
  }

  async restore(id: number): Promise<Task> {
    const task = await this.findOne(id);

    if (!task.archivedAt)
      throw new BadRequestException(`Task with ID ${id} is not in the archives.`);

    task.archivedAt = null;
    return this.taskRepository.save(task);
  }

  async delete(id: number): Promise<Task> {
    const task = await this.findOne(id);

    if (!task.archivedAt)
      throw new BadRequestException(`Task with ID ${id} is not in the archives.`);

    task.deletedAt = new Date();
    return this.taskRepository.save(task);
  }
}
