import { OmitType, PartialType } from '@nestjs/mapped-types';
import { CreateUserDto } from './create-user.dto.js';

export class UpdateUsernameDto extends PartialType(OmitType(CreateUserDto, ['email', 'password', 'confirmPassword'] as const)) {}
