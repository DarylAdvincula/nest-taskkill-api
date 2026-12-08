import { Repository } from 'typeorm';
import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto.js';
import { UpdateUsernameDto } from './dto/update-username.dto.js';
import { User } from './user.entity.js';
import { InjectRepository } from '@nestjs/typeorm';
import { plainToInstance } from 'class-transformer';
import { UserResponseDto } from './dto/user-response.dto.js';
import { hashPassword } from '../common/helpers/password.helper.js';
import { UserRole } from './user.enum.js';
import { UserLockDto } from './dto/user-lock.dto.js';

@Injectable()
export class UserService {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>
  ) {}

  private toResponseDto(user: User): UserResponseDto
  {
    return plainToInstance(
      UserResponseDto,
      user,
      { excludeExtraneousValues: true }
    );
  }

  private findOneEntity(id: number): Promise<User | null> {
    return this.userRepository.findOneBy({ id });
  }

  private findEntityByEmail(email: string): Promise<User | null> {
    return this.userRepository.findOneBy({ email });
  }
  
  async create(
    createUserDto: CreateUserDto,
    role: UserRole = UserRole.USER
  ): Promise<UserResponseDto> {
    const {
      confirmPassword: _confirm,  // not a user entity column, ...rest are
      password,                   // not a user entity column, ...rest are
      ...rest
    } = createUserDto;

    const existingUser = await this.findEntityByEmail(createUserDto.email);

    if (existingUser)
      throw new ConflictException('Email is already taken.');
    
    const user = this.userRepository.create({
      ...rest,
      role,
      passwordHash: await hashPassword(password),
    });
    return this.toResponseDto(await this.userRepository.save(user));
  }

  findAll() {
    
  }

  async findOne(id: number): Promise<UserResponseDto> {
    const user = await this.findOneEntity(id);

    if (!user)
      throw new NotFoundException('User not found.');

    return this.toResponseDto(user);
  }

  async findOneByEmail(email: string): Promise<UserResponseDto> {
    const user = await this.findEntityByEmail(email);

    if (!user)
      throw new NotFoundException('User not found.');

    return this.toResponseDto(user);
  }

  async updateUsername(
    id: number,
    updateUsernameDto: UpdateUsernameDto
  ): Promise<UserResponseDto>
  {
    const user = await this.userRepository.preload({ id, ...updateUsernameDto});

    if (!user)
      throw new NotFoundException(`User not found.`);

    return this.userRepository.save(user);
  }

  async lock(
    id: number,
    { lockDurationDays }: UserLockDto
  ): Promise<UserResponseDto> {
    const user = await this.findOneEntity(id);

    if (!user)
      throw new NotFoundException(`User not found.`);

    user.lockedUntil = new Date(Date.now() + lockDurationDays * 24 * 60 * 60 * 1000);
    return this.toResponseDto(await this.userRepository.save(user));
  }

  async unlock(id: number): Promise<UserResponseDto> {
    const user = await this.findOneEntity(id);

    if (!user)
      throw new NotFoundException(`User not found.`);

    user.lockedUntil = null;
    return this.toResponseDto(await this.userRepository.save(user));
  }

  async ban(id: number): Promise<UserResponseDto> {
    const user = await this.findOneEntity(id);

    if (!user)
      throw new NotFoundException(`User not found.`);

    user.bannedAt = new Date();
    return this.toResponseDto(await this.userRepository.save(user));
  }

  async unban(id: number): Promise<UserResponseDto> {
    const user = await this.findOneEntity(id);

    if (!user)
      throw new NotFoundException(`User not found.`);

    user.bannedAt = null;
    return this.toResponseDto(await this.userRepository.save(user));
  }

  async deactivate(id: number): Promise<UserResponseDto> {
    const user = await this.findOneEntity(id);

    if (!user)
      throw new NotFoundException(`User not found.`);

    user.deactivatedAt = new Date();
    return this.toResponseDto(await this.userRepository.save(user));
  }

  async reactivate(id: number): Promise<UserResponseDto> {
    const user = await this.findOneEntity(id);

    if (!user)
      throw new NotFoundException(`User not found.`);

    user.deactivatedAt = null;
    return this.toResponseDto(await this.userRepository.save(user));
  }
}
