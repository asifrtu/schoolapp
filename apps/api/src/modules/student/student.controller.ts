import { Request, Response }
from "express";

import { StudentService }
from "./student.service.js";

import { asyncHandler }
from "@/infrastructure/handlers/asyncHandler.js";

import {
  successResponse,
  paginationResponse,
} from "@/infrastructure/http/api-response.js";

import { HTTP_STATUS }
from "@/infrastructure/http/http-status.js";

// ======================================================
// STUDENT CONTROLLER
// ======================================================

export const studentController = {

  // ====================================================
  // GET ALL
  // ====================================================

  getAllStudents:
    asyncHandler(
      async (
        req: Request,
        res: Response
      ) => {

        const {
          page = 1,
          pageSize = 10,
          classId,
        } = req.query;

        const result =
          await StudentService
            .getAllStudents(
              Number(page),
              Number(pageSize),
              classId as string
            );

        return paginationResponse({
          res,

          message:
            "Students fetched successfully",

          data:
            result.data,

          meta: {
            page:
              result.page,

            limit:
              result.pageSize,

            total:
              result.total,

            totalPages:
              result.totalPages,
          },
        });
      }
    ),

  // ====================================================
  // GET BY ID
  // ====================================================

  getStudentById:
    asyncHandler(
      async (
        req: Request,
        res: Response
      ) => {

        const student =
          await StudentService
            .getStudentById(
              req.params.id
            );

        return successResponse({
          res,

          message:
            "Student fetched successfully",

          data:
            student,
        });
      }
    ),

  // ====================================================
  // CREATE
  // ====================================================

  createStudent:
    asyncHandler(
      async (
        req: Request,
        res: Response
      ) => {

        const student =
          await StudentService
            .createStudent(
              req.body
            );

        return successResponse({

          res,

          statusCode:
            HTTP_STATUS.CREATED,

          message:
            "Student created successfully",

          data:
            student,
        });
      }
    ),

  // ====================================================
  // UPDATE
  // ====================================================

  updateStudent:
    asyncHandler(
      async (
        req: Request,
        res: Response
      ) => {

        const student =
          await StudentService
            .updateStudent(
              req.params.id,
              req.body
            );

        return successResponse({
          res,

          message:
            "Student updated successfully",

          data:
            student,
        });
      }
    ),

  // ====================================================
  // DELETE
  // ====================================================

  deleteStudent:
    asyncHandler(
      async (
        req: Request,
        res: Response
      ) => {

        await StudentService
          .deleteStudent(
            req.params.id
          );

        return successResponse({
          res,

          message:
            "Student deleted successfully",
        });
      }
    ),
};