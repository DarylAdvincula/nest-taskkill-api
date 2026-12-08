import { Transform } from 'class-transformer';
import {
    IsNotEmpty,
    IsString,
    MaxLength,
    MinLength,
} from 'class-validator';
import { Match } from '../../common/decorators/validation.decorators.js';

export class CreateUserDto {
    @IsString()
    @IsNotEmpty()
    @MaxLength(30)
    @Transform(({ value }) => typeof value === 'string' ? value.trim() : value)
    username!: string;

    @IsString()
    @IsNotEmpty()
    @MaxLength(255)
    @Transform(({ value }) => typeof value === 'string' ? value.trim() : value)
    email!: string;

    @IsString()
    @IsNotEmpty()
    @MinLength(6)
    @MaxLength(255)
    password!: string;

    @IsString()
    @IsNotEmpty()
    @Match('password', { message: 'Passwords do not match.' })
    confirmPassword!: string;
}
