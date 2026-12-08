import {
    Column,
    CreateDateColumn,
    Entity,
    PrimaryGeneratedColumn,
    UpdateDateColumn
} from 'typeorm';
import { UserRole } from './user.enum.js';

@Entity('users')
export class User {
    @PrimaryGeneratedColumn()
    id!: number;

    @Column({ length: 30 })
    username!: string;

    @Column({
        unique: true,
        length: 255
    })
    email!: string;

    @Column({
        type: 'simple-enum',
        enum: UserRole,
        default: UserRole.USER,
    })
    role!: UserRole;

    @Column({ length: 255 })
    passwordHash!: string;

    @CreateDateColumn()
    joinedAt!: Date;

    @UpdateDateColumn()
    updatedAt!: Date;

    @Column({
        type: 'datetime',
        nullable: true,
    })
    lockedUntil: Date | null;

    @Column({
        type: 'datetime',
        nullable: true,
    })
    deactivatedAt: Date | null;

    @Column({
        type: 'datetime',
        nullable: true
    })
    bannedAt: Date | null;
}
