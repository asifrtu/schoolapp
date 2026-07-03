import {
  Prisma,
} from "@school/db";

import { ApiError }
from "@/infrastructure/errors/ApiError.js";

import { HTTP_STATUS }
from "@/infrastructure/http/http-status.js";

import { ERROR_CODES }
from "@/infrastructure/errors/error.codes.js";

import { ERROR_MESSAGES }
from "@/infrastructure/errors/error.messages.js";

import { attendanceRepository }
from "./attendance.repository.js";

// ======================================================
// ATTENDANCE SERVICE
// ======================================================

export class AttendanceService {

  // ====================================================
  // GET ATTENDANCE BY STUDENT
  // ====================================================

  static async getAttendanceByStudent(
    studentId: string,
    startDate?: Date,
    endDate?: Date
  ) {

    const where:
      Prisma.AttendanceRecordWhereInput = {
        studentId,
      };

    if (
      startDate &&
      endDate
    ) {

      where.date = {

        gte: startDate,

        lte: endDate,
      };
    }

    return attendanceRepository
      .getAttendanceByStudent(
        where
      );
  }

  // ====================================================
  // GET ATTENDANCE BY CLASS
  // ====================================================

  static async getAttendanceByClass(
    classId: string,
    date: Date
  ) {

    const startDate =
      new Date(date);

    startDate.setHours(
      0,
      0,
      0,
      0
    );

    const endDate =
      new Date(date);

    endDate.setHours(
      23,
      59,
      59,
      999
    );

    return attendanceRepository
      .getAttendanceByClass(
        classId,
        startDate,
        endDate
      );
  }

  // ====================================================
  // MARK ATTENDANCE
  // ====================================================

  static async markAttendance(
    data: Prisma.AttendanceRecordCreateInput
  ) {

    const attendanceDate =
      new Date(data.date as Date);

    attendanceDate.setHours(
      0,
      0,
      0,
      0
    );

    const existingRecord =
      await attendanceRepository
        .findAttendanceRecord(

          data.student.connect?.id as string,

          data.teacher.connect?.id as string,

          attendanceDate
        );

    // ==============================================
    // UPDATE EXISTING
    // ==============================================

    if (existingRecord) {

      return attendanceRepository
        .updateAttendance(

          existingRecord.id,

          {
            status:
              data.status,

            remarks:
              data.remarks,
          }
        );
    }

    // ==============================================
    // CREATE NEW
    // ==============================================

    return attendanceRepository
      .createAttendance({

        ...data,

        date:
          attendanceDate,
      });
  }

  // ====================================================
  // BULK MARK ATTENDANCE
  // ====================================================

  static async bulkMarkAttendance(
    teacherId: string,
    classId: string,
    date: Date,
    records: Array<{
      studentId: string;
      status: string;
      remarks?: string;
    }>
  ) {

    return Promise.all(

      records.map(

        (record) =>

          this.markAttendance({

            student: {
              connect: {
                id: record.studentId,
              },
            },

            teacher: {
              connect: {
                id: teacherId,
              },
            },

            date,

            status:
              record.status as any,

            remarks:
              record.remarks,
          })
      )
    );
  }

  // ====================================================
  // GET ATTENDANCE STATS
  // ====================================================

  static async getAttendanceStats(
    studentId: string
  ) {

    const records =
      await attendanceRepository
        .getAttendanceStats(
          studentId
        );

    const total =
      records.length;

    const present =
      records.filter(
        (r) =>
          r.status ===
          "PRESENT"
      ).length;

    const absent =
      records.filter(
        (r) =>
          r.status ===
          "ABSENT"
      ).length;

    const late =
      records.filter(
        (r) =>
          r.status ===
          "LATE"
      ).length;

    const leave =
      records.filter(
        (r) =>
          r.status ===
          "LEAVE"
      ).length;

    return {

      total,

      present,

      absent,

      late,

      leave,

      percentage:

        total > 0

          ? Number(
              (
                (present / total)
                * 100
              ).toFixed(2)
            )

          : 0,
    };
  }

  // ====================================================
  // DELETE ATTENDANCE
  // ====================================================

  static async deleteAttendance(
    id: string
  ) {

    const attendance =
      await attendanceRepository
        .findUnique({

          where: { id },
        });

    if (!attendance) {

      throw new ApiError(

        HTTP_STATUS.NOT_FOUND,

        ERROR_CODES.ATTENDANCE_NOT_FOUND,

        ERROR_MESSAGES.ATTENDANCE_NOT_FOUND
      );
    }

    return attendanceRepository
      .deleteAttendance(id);
  }
}