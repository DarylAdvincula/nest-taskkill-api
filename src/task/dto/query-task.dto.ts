import { Transform, Type } from "class-transformer";
import {
    IsBoolean,
    IsEnum,
    IsInt,
    IsOptional,
    IsString,
    Max,
    MaxLength,
    Min
} from "class-validator";
import { TaskSortBy } from "../enums/task-sort-by.enum.js";
import { SortOrder } from "../../common/enums/sort-order.enum.js";
import { TaskStatus } from "../enums/task-status.enum.js";

export class QueryTaskDto {
    @IsOptional()
    @IsString()
    @MaxLength(100)
    @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
    search?: string;

    @IsOptional()
    @IsEnum(TaskStatus)
    status?: TaskStatus;
    
    @IsOptional()
    @Transform(({ value }) => {
        if (value === '1' || value === 1)
            return true;
        if (value === '0' || value === 0)
            return false;
        return value;
    })
    @IsBoolean()
    archived: boolean = false;
    
    @IsOptional()
    @IsEnum(TaskSortBy)
    sortBy: TaskSortBy = TaskSortBy.CREATED_AT;

    @IsOptional()
    @IsEnum(SortOrder)
    order: SortOrder = SortOrder.DESC;

    @IsOptional()
    @Type(() => Number)
    @IsInt()
    @Min(1)
    page: number = 1;

    @IsOptional()
    @Type(() => Number)
    @IsInt()
    @Min(1)
    @Max(100)
    limit: number = 10;
}