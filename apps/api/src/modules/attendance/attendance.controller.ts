import {
  Request,
  Response,
} from "express";

import {
  createAttendanceSchema,
} from "@school/shared";

import { AttendanceService }
from "./attendance.service.js";

import { asyncHandler }
from "@/infrastructure/handlers/asyncHandler.js";

import {
  successResponse,
} from "@/infrastructure/http/api-response.js";

import { HTTP_STATUS }
from "@/infrastructure/http/http-status.js";

// ======================================================
// ATTENDANCE CONTROLLER
// ======================================================

export const attendanceController = {

  // ====================================================
  // GET BY STUDENT
  // ====================================================

  getAttendanceByStudent:
    asyncHandler(

      async (
        req: Request,
        res: Response
      ) => {

        const {
          startDate,
          endDate,
        } = req.query;

        const records =
          await AttendanceService
            .getAttendanceByStudent(

              req.params.studentId,

              startDate
                ? new Date(
                    startDate as string
                  )
                : undefined,

              endDate
                ? new Date(
                    endDate as string
                  )
                : undefined
            );

        return successResponse({

          res,

          message:
            "Attendance fetched successfully",

          data:
            records,
        });
      }
    ),

  // ====================================================
  // GET BY CLASS
  // ====================================================

  getAttendanceByClass:
    asyncHandler(

      async (
        req: Request,
        res: Response
      ) => {

        const records =
          await AttendanceService
            .getAttendanceByClass(

              req.params.classId,

              new Date(
                req.query.date as string
              )
            );

        return successResponse({

          res,

          message:
            "Class attendance fetched successfully",

          data:
            records,
        });
      }
    ),

  // ====================================================
  // MARK ATTENDANCE
  // ====================================================

  markAttendance:
    asyncHandler(

      async (
        req: Request,
        res: Response
      ) => {

        const validatedData =
          createAttendanceSchema
            .parse(req.body);

        const record =
          await AttendanceService
            .markAttendance(
              validatedData
            );

        return successResponse({

          res,

          statusCode:
            HTTP_STATUS.CREATED,

          message:
            "Attendance marked successfully",

          data:
            record,
        });
      }
    ),

  // ====================================================
  // BULK MARK ATTENDANCE
  // ====================================================

  bulkMarkAttendance:
    asyncHandler(

      async (
        req: Request,
        res: Response
      ) => {

        const {
          teacherId,
          classId,
          date,
          records,
        } = req.body;

        const result =
          await AttendanceService
            .bulkMarkAttendance(

              teacherId,

              classId,

              new Date(date),

              records
            );

        return successResponse({

          res,

          statusCode:
            HTTP_STATUS.CREATED,

          message:
            "Bulk attendance marked successfully",

          data:
            result,
        });
      }
    ),

  // ====================================================
  // GET STATS
  // ====================================================

  getAttendanceStats:
    asyncHandler(

      async (
        req: Request,
        res: Response
      ) => {

        const stats =
          await AttendanceService
            .getAttendanceStats(
              req.params.studentId
            );

        return successResponse({

          res,

          message:
            "Attendance stats fetched successfully",

          data:
            stats,
        });
      }
    ),

  // ====================================================
  // DELETE
  // ====================================================

  deleteAttendance:
    asyncHandler(

      async (
        req: Request,
        res: Response
      ) => {

        await AttendanceService
          .deleteAttendance(
            req.params.id
          );

        return successResponse({

          res,

          message:
            "Attendance deleted successfully",
        });
      }
    ),
};