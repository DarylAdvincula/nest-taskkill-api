import {
  ObjectLiteral,
  Repository
} from 'typeorm';
import {
  PaginationOptions,
  PaginationResult
} from '../interfaces/pagination.interface.js';

export async function findPaginated<T extends ObjectLiteral>(
  repository: Repository<T>,
  {
    page = 1,
    limit = 10,
    maxLimit = 100,
    sortOptions,
    queryOptions,
  }: PaginationOptions<T> = {},
): Promise<PaginationResult<T>> {
  const take = Math.max(1, Math.min(maxLimit, limit));
  const finalPage = Math.max(1, page);
  const skip = (finalPage - 1) * take;
  const [data, total] = await repository.findAndCount({
    ...queryOptions,
    skip,
    take,
    order: sortOptions ?? queryOptions?.order,
  });
  const totalPages = Math.ceil(total / take);
  return {
    data,
    page: finalPage,
    limit: take,
    totalPages,
    total,
    hasNextPage: page < totalPages,
    hasPrevPage: page > 1,
  };
}
