import { prisma }
from "@school/db";

import { BaseRepository }
from "@/infrastructure/db/base.repository.js";

// ======================================================
// STUDENT REPOSITORY
// ======================================================

export class StudentRepository
  extends BaseRepository<
    typeof prisma.student
  > {

  constructor() {
    super(prisma.student);
  }

  // ====================================================
  // FIND USER BY EMAIL
  // ====================================================

  findUserByEmail(
    email: string
  ) {

    return prisma.user.findUnique({
      where: { email },
    });
  }

  // ====================================================
  // FIND USER BY PHONE
  // ====================================================

  findUserByPhone(
    phoneNumber: string
  ) {

    return prisma.user.findUnique({
      where: { phoneNumber },
    });
  }

  // ====================================================
  // CREATE STUDENT
  // ====================================================

  createStudent(data: any) {

    return prisma.user.create({
      data,
      include: {
        Student: true,
        StudentAcademicInfo: true,
      },
    });
  }
}

export const studentRepository =
  new StudentRepository();