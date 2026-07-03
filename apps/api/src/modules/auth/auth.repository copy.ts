// packages/repositories/auth.repo.ts
import { prisma, Prisma } from "@school/db";
import { BaseRepository } from "../base.repository.js";
import { RegisterInput } from "@school/shared";

export class AuthRepository extends BaseRepository<
    typeof prisma.user,
    Prisma.UserFindFirstArgs,
    Prisma.UserFindUniqueArgs,
    Prisma.UserFindManyArgs,
    Prisma.UserCreateArgs,
    Prisma.UserUpdateArgs
    > {
    constructor() {
        super(prisma.user);
    }

    create(data: RegisterInput) {
        return this.model.create({data});
    }

    findByInput(input: string) {
        return this.model.findUnique({
        where: { input },
        });
    }

  
    getProfileById(userId: string) {
        return this.model.findUnique({
            where: { id: userId },
            select: {
            id: true,
            email: true,
            firstName: true,
            lastName: true,
            phone: true,
            role: true,
            isActive: true,
            avatar: true,
            },
        });
    }
}

export const authRepository = new AuthRepository();