import {
    IsInt,
    Max,
    Min
} from 'class-validator';

export class UserLockDto {
    @IsInt()
    @Min(1)
    @Max(365)
    lockDurationDays!: number;
}