import { DataSource } from 'typeorm';
import { Task } from '../task/entities/task.entity.js';

export default new DataSource({
    type: 'better-sqlite3',
    database: 'database.sqlite',
    entities: [Task],
    migrations: ['src/database/migrations/*.ts'],
    synchronize: false,
});
