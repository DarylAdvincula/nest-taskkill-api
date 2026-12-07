import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateTaskDto } from './dto/create-task.dto.js';
import { UpdateTaskDto } from './dto/update-task.dto.js';
import { InjectRepository } from '@nestjs/typeorm';
import { Task } from './entities/task.entity.js';
import { IsNull, Like, Not, Repository } from 'typeorm';
import { TaskStatus } from './enums/task-status.enum.js';
import { PaginationResult } from '../common/interfaces/pagination.interface.js';
import { findPaginated } from '../common/helpers/pagination.helper.js';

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

  async findAll(
    search?: string,
    status?: TaskStatus,
    archived?: boolean,
    page: number = 1,
    limit: number = 10,
    sortOrder: 'ASC' | 'DESC' = 'DESC',
  ): Promise<PaginationResult<Task>> {
    const keyword = search?.trim();
    const where = [
      {
        ...(keyword ? { title: Like(`%${keyword}%`) } : {}),
        ...(status ? { status } : {}),
        ...(archived !== null ? { archivedAt: archived ? Not(IsNull()) : IsNull() } : {}),
        deletedAt: IsNull(),
      },
      {
        ...(keyword ? { description: Like(`%${keyword}%`) } : {}),
        ...(status ? { status } : {}),
        ...(archived !== null ? { archivedAt: archived ? Not(IsNull()) : IsNull() } : {}),
        deletedAt: IsNull(),
      },
    ];
    return findPaginated<Task>(
      this.taskRepository,
      {
        page,
        limit,
        sortOrder: { createdAt: sortOrder },
        queryOptions: { where }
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
