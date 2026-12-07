import { FindManyOptions, FindOptionsOrder } from 'typeorm';

export interface PaginationOptions<T> {
    page?: number;
    limit?: number;
    sortOrder?: FindOptionsOrder<T> | undefined;
    maxLimit?: number;
    queryOptions?: FindManyOptions<T> | undefined
}

export interface PaginationResult<T> {
    data: T[];
    total: number;
    page: number;
    limit: number;
    totalPages: number;
}