import {
  prisma,
  Prisma,
} from "@school/db";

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
  // GET ALL STUDENTS
  // ====================================================

  getAllStudents(
    where: Prisma.StudentWhereInput,
    skip: number,
    take: number
  ) {

    return this.findMany({

      where,

      skip,

      take,

      include: {
        user: true,
        class: true,
      },
    });
  }

  // ====================================================
  // COUNT STUDENTS
  // ====================================================

  countStudents(
    where: Prisma.StudentWhereInput
  ) {

    return this.count({
      where,
    });
  }

  // ====================================================
  // GET STUDENT BY ID
  // ====================================================

  getStudentById(
    id: string
  ) {

    return this.findUnique({

      where: { id },

      include: {
        user: true,
        class: true,
      },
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

  // ====================================================
  // UPDATE STUDENT
  // ====================================================

  updateStudent(
    id: string,
    data: Prisma.StudentUpdateInput
  ) {

    return this.update({

      where: { id },

      data,

      include: {
        user: true,
        class: true,
      },
    });
  }

  // ====================================================
  // DELETE STUDENT
  // ====================================================

  deleteStudent(id: string) {

    return this.delete({
      where: { id },
    });
  }
}

export const studentRepository =
  new StudentRepository();