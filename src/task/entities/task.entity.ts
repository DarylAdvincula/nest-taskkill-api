import {
    Entity,
    PrimaryGeneratedColumn,
    Column,
    CreateDateColumn,
    UpdateDateColumn,
    DeleteDateColumn,
} from 'typeorm';
import { TaskStatus } from '../enums/task-status.enum.js';

@Entity('tasks')
export class Task {
    @PrimaryGeneratedColumn()
    id!: number;

    @Column()
    title!: string;
    
    @Column({
        type: 'text',
        nullable: true
    })
    description: string | null;

    @Column({
        type: 'simple-enum',
        enum: TaskStatus,
        default: TaskStatus.PENDING,
    })
    status!: TaskStatus;

    @CreateDateColumn()
    createdAt!: Date;

    @UpdateDateColumn()
    updatedAt!: Date;

    @Column({
        type: 'datetime',
        nullable: true
    })
    archivedAt: Date | null;

    @DeleteDateColumn({ nullable: true })
    deletedAt: Date | null;
}
