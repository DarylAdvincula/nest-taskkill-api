import { randomUUID } from 'node:crypto';
import { FindOperator, Raw } from 'typeorm';

function escapeLike(value: string): string {
  return value.replace(/[\\%_]/g, '\\$&');
}

export function escapedLike(value: string): FindOperator<string> {
  const param = `like_${randomUUID().replaceAll('-', '')}`;
  return Raw(
    (alias) => `${alias} LIKE :${param} ESCAPE '\\'`,
    { [param]: `%${escapeLike(value)}%` },
  );
}