import { MigrationInterface, QueryRunner } from "typeorm";

export class TaskMakeArchivedAtColumnTypeIntoDatetime1796631657243 implements MigrationInterface {
    name = 'TaskMakeArchivedAtColumnTypeIntoDatetime1796631657243'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "temporary_tasks" ("id" integer PRIMARY KEY AUTOINCREMENT NOT NULL, "title" varchar NOT NULL, "description" text, "status" varchar CHECK( "status" IN ('pending','in-progress','completed') ) NOT NULL DEFAULT ('pending'), "createdAt" datetime NOT NULL DEFAULT (datetime('now')), "updatedAt" datetime NOT NULL DEFAULT (datetime('now')), "archivedAt" date, "deletedAt" datetime)`);
        await queryRunner.query(`INSERT INTO "temporary_tasks"("id", "title", "description", "status", "createdAt", "updatedAt", "archivedAt", "deletedAt") SELECT "id", "title", "description", "status", "createdAt", "updatedAt", "archivedAt", "deletedAt" FROM "tasks"`);
        await queryRunner.query(`DROP TABLE "tasks"`);
        await queryRunner.query(`ALTER TABLE "temporary_tasks" RENAME TO "tasks"`);
        await queryRunner.query(`CREATE TABLE "temporary_tasks" ("id" integer PRIMARY KEY AUTOINCREMENT NOT NULL, "title" varchar NOT NULL, "description" text, "status" varchar CHECK( "status" IN ('pending','in-progress','completed') ) NOT NULL DEFAULT ('pending'), "createdAt" datetime NOT NULL DEFAULT (datetime('now')), "updatedAt" datetime NOT NULL DEFAULT (datetime('now')), "archivedAt" datetime, "deletedAt" datetime)`);
        await queryRunner.query(`INSERT INTO "temporary_tasks"("id", "title", "description", "status", "createdAt", "updatedAt", "archivedAt", "deletedAt") SELECT "id", "title", "description", "status", "createdAt", "updatedAt", "archivedAt", "deletedAt" FROM "tasks"`);
        await queryRunner.query(`DROP TABLE "tasks"`);
        await queryRunner.query(`ALTER TABLE "temporary_tasks" RENAME TO "tasks"`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "tasks" RENAME TO "temporary_tasks"`);
        await queryRunner.query(`CREATE TABLE "tasks" ("id" integer PRIMARY KEY AUTOINCREMENT NOT NULL, "title" varchar NOT NULL, "description" text, "status" varchar CHECK( "status" IN ('pending','in-progress','completed') ) NOT NULL DEFAULT ('pending'), "createdAt" datetime NOT NULL DEFAULT (datetime('now')), "updatedAt" datetime NOT NULL DEFAULT (datetime('now')), "archivedAt" date, "deletedAt" datetime)`);
        await queryRunner.query(`INSERT INTO "tasks"("id", "title", "description", "status", "createdAt", "updatedAt", "archivedAt", "deletedAt") SELECT "id", "title", "description", "status", "createdAt", "updatedAt", "archivedAt", "deletedAt" FROM "temporary_tasks"`);
        await queryRunner.query(`DROP TABLE "temporary_tasks"`);
        await queryRunner.query(`ALTER TABLE "tasks" RENAME TO "temporary_tasks"`);
        await queryRunner.query(`CREATE TABLE "tasks" ("id" integer PRIMARY KEY AUTOINCREMENT NOT NULL, "title" varchar NOT NULL, "description" text, "status" varchar CHECK( "status" IN ('pending','in-progress','completed') ) NOT NULL DEFAULT ('pending'), "createdAt" datetime NOT NULL DEFAULT (datetime('now')), "updatedAt" datetime NOT NULL DEFAULT (datetime('now')), "archivedAt" date, "deletedAt" datetime)`);
        await queryRunner.query(`INSERT INTO "tasks"("id", "title", "description", "status", "createdAt", "updatedAt", "archivedAt", "deletedAt") SELECT "id", "title", "description", "status", "createdAt", "updatedAt", "archivedAt", "deletedAt" FROM "temporary_tasks"`);
        await queryRunner.query(`DROP TABLE "temporary_tasks"`);
    }

}
