import { BaseRepository } from "@/infrastructure/db/base.repository.js";
import {
  prisma,
  Prisma,
} from "@school/db";

import { RegisterInput }
from "@school/shared";


// ======================================================
// AUTH REPOSITORY
// ======================================================

export class AuthRepository
  extends BaseRepository<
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

  // ====================================================
  // CREATE USER
  // ====================================================

  create(data: RegisterInput) {

    return this.model.create({
      data,
    });
  }

  // ====================================================
  // FIND BY EMAIL
  // ====================================================

  findByEmail(email: string) {

    return this.model.findUnique({
      where: { email },
    });
  }

  // ====================================================
  // GET PROFILE
  // ====================================================

  getProfileById(userId: string) {

    return this.model.findUnique({

      where: {
        id: userId,
      },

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

export const authRepository =
  new AuthRepository();