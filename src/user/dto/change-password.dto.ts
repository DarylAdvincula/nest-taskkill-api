import {
    IsNotEmpty,
    IsString,
    MaxLength,
    MinLength
} from 'class-validator';
import { Match } from '../../common/decorators/validation.decorators.js';

export class ChangePasswordDto {
    @IsString()
    @IsNotEmpty()
    @MaxLength(255)
    currentPassword!: string;

    @IsString()
    @IsNotEmpty()
    @MinLength(6)
    @MaxLength(255)
    newPassword!: string;

    @IsString()
    @IsNotEmpty()
    @Match('newPassword', { message: 'Passwords do not match.' })
    confirmNewPassword!: string;
}
