import {
  prisma,
  Prisma,
} from "@school/db";

import { BaseRepository }
from "@/infrastructure/db/base.repository.js";

// ======================================================
// ATTENDANCE REPOSITORY
// ======================================================

export class AttendanceRepository
  extends BaseRepository<
    typeof prisma.attendanceRecord
  > {

  constructor() {
    super(
      prisma.attendanceRecord
    );
  }

  // ====================================================
  // GET ATTENDANCE BY STUDENT
  // ====================================================

  getAttendanceByStudent(
    where: Prisma.AttendanceRecordWhereInput
  ) {

    return this.findMany({

      where,

      include: {

        teacher: {
          include: {
            user: true,
          },
        },
      },

      orderBy: {
        date: "desc",
      },
    });
  }

  // ====================================================
  // GET ATTENDANCE BY CLASS
  // ====================================================

  getAttendanceByClass(
    classId: string,
    startDate: Date,
    endDate: Date
  ) {

    return prisma.student.findMany({

      where: {
        classId,
      },

      include: {

        user: true,

        attendance: {

          where: {

            date: {

              gte: startDate,

              lte: endDate,
            },
          },
        },
      },
    });
  }

  // ====================================================
  // FIND EXISTING RECORD
  // ====================================================

  findAttendanceRecord(
    studentId: string,
    teacherId: string,
    date: Date
  ) {

    return this.findUnique({

      where: {

        studentId_teacherId_date: {

          studentId,

          teacherId,

          date,
        },
      },
    });
  }

  // ====================================================
  // CREATE ATTENDANCE
  // ====================================================

  createAttendance(
    data: Prisma.AttendanceRecordCreateInput
  ) {

    return this.create({

      data,

      include: {

        student: {
          include: {
            user: true,
          },
        },
      },
    });
  }

  // ====================================================
  // UPDATE ATTENDANCE
  // ====================================================

  updateAttendance(
    id: string,
    data: Prisma.AttendanceRecordUpdateInput
  ) {

    return this.update({

      where: { id },

      data,

      include: {

        student: {
          include: {
            user: true,
          },
        },
      },
    });
  }

  // ====================================================
  // DELETE ATTENDANCE
  // ====================================================

  deleteAttendance(
    id: string
  ) {

    return this.delete({
      where: { id },
    });
  }

  // ====================================================
  // GET ATTENDANCE STATS
  // ====================================================

  getAttendanceStats(
    studentId: string
  ) {

    return this.findMany({

      where: {
        studentId,
      },
    });
  }
}

export const attendanceRepository =
  new AttendanceRepository();