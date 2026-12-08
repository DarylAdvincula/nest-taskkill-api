import {
    FindManyOptions,
    ObjectLiteral,
} from 'typeorm';

export interface PaginationOptions<T extends ObjectLiteral> {
    page?: number;
    limit?: number;
    maxLimit?: number;
    queryOptions?: FindManyOptions<T>;
}

export interface PaginationResult<T> {
    data: T[];
    total: number;
    page: number;
    limit: number;
    totalPages: number;
    hasNextPage: boolean;
    hasPrevPage: boolean;
}