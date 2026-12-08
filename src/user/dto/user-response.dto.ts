import { Expose } from "class-transformer";
import { UserRole } from "../user.enum.js";

export class UserResponseDto {
    @Expose()
    id!: number;

    @Expose()
    username!: string;

    @Expose()
    email!: string;

    @Expose()
    role!: UserRole;

    @Expose()
    joinedAt!: Date;

    @Expose()
    updatedAt!: Date;

    @Expose()
    lockedUntil: Date | null;

    @Expose()
    deactivatedAt: Date | null;

    @Expose()
    bannedAt: Date | null;
}