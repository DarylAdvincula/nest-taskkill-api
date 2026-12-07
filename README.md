# NestJS Taskkill API

A simple RESTful Task API built with **NestJS**, **TypeORM**, and **SQLite**.

This project serves as a hands-on learning exercise to familiarize myself with NestJS application architecture, TypeORM, database operations, and REST API development.

## Tech Stack

- **NestJS** – Backend framework
- **TypeScript** – Programming language
- **TypeORM** – Object-relational mapper
- **SQLite** – Relational database
- **class-validator** – Request validation
- **class-transformer** – Object transformation

## Features

- Create, retrieve, update, and delete tasks
- Retrieve tasks with pagination
- Search tasks by keyword
- Filter tasks by status
- Sort task results
- Archive and restore tasks
- Soft deletion
- Automatic creation and update timestamps
- Database schema management through migrations
- Request payload validation

## Task Properties

| Property | Description |
|---|---|
| `id` | Unique task identifier |
| `title` | Task title |
| `description` | Optional task description |
| `status` | Current task status |
| `createdAt` | Date and time the task was created |
| `updatedAt` | Date and time the task was last updated |
| `archivedAt` | Date and time the task was archived |
| `deletedAt` | Date and time the task was soft-deleted |

### Task Statuses

- `PENDING`
- `IN_PROGRESS`
- `COMPLETED`

## API Operations

| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/tasks` | Create a task |
| `GET` | `/tasks` | Retrieve tasks |
| `GET` | `/tasks/:id` | Retrieve a specific task |
| `PATCH` | `/tasks/:id` | Update a task |
| `PATCH` | `/tasks/:id/archive` | Archive a task |
| `PATCH` | `/tasks/:id/restore` | Restore an archived task |
| `DELETE` | `/tasks/:id` | Soft-delete a task |

## Getting Started

### Prerequisites

- Node.js
- npm

### Installation

Clone the repository:

```bash
git clone <repository-url>
cd nest-taskkill-api
```

Install dependencies:

```bash
npm install
```

### Database Migrations

Generate a migration after making entity changes:

```bash
npm run migration:generate -- src/database/migrations/YourMigrationName
```

Run pending migrations:

```bash
npm run migration:run
```

Check migration status:

```bash
npm run migration:show
```

Revert the most recently executed migration:

```bash
npm run migration:revert
```

### Running the Application

Development mode:

```bash
npm run start:dev
```

Production mode:

```bash
npm run build
npm run start:prod
```

## Project Scope

This project intentionally focuses on the fundamentals of building a REST API with NestJS and TypeORM.

The following topics are outside its scope:

- Authentication
- Authorization
- Role-Based Access Control (RBAC)
- Unit and end-to-end testing

The goal is to understand the framework's core concepts and become comfortable working with its ecosystem before exploring more advanced application requirements.

## Learning Objectives

- Understand NestJS modules, controllers, and providers.
- Practice dependency injection.
- Work with TypeORM entities and repositories.
- Understand database relationships and column definitions.
- Manage database schemas using migrations.
- Implement CRUD operations and query filtering.
- Handle pagination and sorting.
- Understand soft deletion and record archiving.
- Apply request validation and exception handling.

---

**Status:** Learning / Experimental Project