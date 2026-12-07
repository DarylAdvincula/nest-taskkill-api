import {
    FindManyOptions,
    FindOptionsOrder,
    ObjectLiteral,
} from 'typeorm';

export interface PaginationOptions<T extends ObjectLiteral> {
    page?: number;
    limit?: number;
    maxLimit?: number;
    sortOrder?: FindOptionsOrder<T>;
    queryOptions?: FindManyOptions<T>;
}

export interface PaginationResult<T> {
    data: T[];
    total: number;
    page: number;
    limit: number;
    totalPages: number;
}