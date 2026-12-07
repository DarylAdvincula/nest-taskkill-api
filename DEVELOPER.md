## Migrations

Migrations are used to manage database schema changes without relying on automatic schema synchronization.

### Creating a Migration

**Long version:**

```bash
npx typeorm-ts-node-esm migration:generate src/database/migrations/InitialSchema -d src/database/data-source.ts
```

**Short version:**

```bash
npm run migration:generate -- src/database/migrations/{MigrationName}
```

Replace `{MigrationName}` with a descriptive name for your migration.

### Running Migrations

**Long version:**

```bash
npx typeorm-ts-node-esm migration:run -d src/database/data-source.ts
```

**Short version:**

```bash
npm run migration:run
```

### Additional Migration Commands

| Command | Description |
|---|---|
| `npm run migration:show` | Displays migration execution status. |
| `npm run migration:revert` | Reverts the most recently executed migration. |
| `npm run migration:create -- src/database/migrations/{MigrationName}` | Creates an empty migration file. |

## TypeORM

### Soft Deletes

TypeORM supports soft deletion through the `@DeleteDateColumn()` decorator.

When an entity has a configured `@DeleteDateColumn()`, records with a non-null deletion timestamp are automatically excluded from standard repository queries.

For example:

```ts
@DeleteDateColumn({ type: 'datetime', nullable: true })
deletedAt: Date | null;
```

When querying a soft-deleted record by its primary key using `findOneBy()`, TypeORM returns `null` because soft-deleted records are excluded by default.

To explicitly include soft-deleted records, use the `withDeleted` option:

```ts
const task = await repository.findOne({
  where: { id },
  withDeleted: true,
});
```

**Note:** Soft deletion does not physically remove the record from the database. It updates the deletion timestamp instead.