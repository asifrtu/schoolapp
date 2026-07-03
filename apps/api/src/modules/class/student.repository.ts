import { BaseRepository } from "@/infrastructure/db/base.repository.js";
import {
  prisma,
  Prisma,
} from "@school/db";



// ======================================================
// STUDENT REPOSITORY
// ======================================================

export class StudentRepository
  extends BaseRepository<
    typeof prisma.student,
    Prisma.StudentFindFirstArgs,
    Prisma.StudentFindUniqueArgs,
    Prisma.StudentFindManyArgs,
    Prisma.StudentCreateArgs,
    Prisma.StudentUpdateArgs
  > {

  constructor() {
    super(prisma.student);
  }

  // ====================================================
  // FIND USER BY EMAIL
  // ====================================================

  findUserByEmail(email: string) {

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

      data: {

        firstName:
          data.firstName,

        lastName:
          data.lastName,

        email:
          data.email,

        phoneNumber:
          data.phoneNumber,

        password:
          data.password,

        roleId:
          data.roleId,

        status:
          data.status,

        StudentAcademicInfo: {
          create: {
            session:
              data.session,

            classSt:
              data.classSt,

            rollNumber:
              data.rollNumber,
          },
        },

        Student: {
          create: {

            admissionDate:
              data.admissionDate,

            dateOfBirth:
              data.dateOfBirth,

            gender:
              data.gender,

            religion:
              data.religion,

            caste:
              data.caste,

            bloodGroup:
              data.bloodGroup,

            disability:
              data.disability,

            disease:
              data.disease,

            fatherName:
              data.fatherName,

            motherName:
              data.motherName,

            guardianName:
              data.guardianName,

            emergencyContact:
              data.emergencyContact,

            address1:
              data.address1,

            address2:
              data.address2,

            notes:
              data.notes,

            studentImage:
              data.studentImage,
          },
        },
      },

      include: {
        Student: true,
        StudentAcademicInfo: true,
      },
    });
  }
}

export const studentRepository =
  new StudentRepository();