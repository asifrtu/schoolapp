import bcrypt from "bcryptjs";

import { ApiError }
from "@/infrastructure/errors/ApiError.js";

import { HTTP_STATUS }
from "@/infrastructure/http/http-status.js";

import { ERROR_CODES }
from "@/infrastructure/errors/error.codes.js";

import { ERROR_MESSAGES }
from "@/infrastructure/errors/error.messages.js";

import { studentRepository }
from "./student.repository.js";

// ======================================================
// STUDENT SERVICE
// ======================================================

export class StudentService {

  // ====================================================
  // GET ALL
  // ====================================================

  static async getAllStudents(
    page = 1,
    pageSize = 10,
    classId?: string
  ) {

    const skip =
      (page - 1) * pageSize;

    const whereClause =
      classId
        ? { classId }
        : {};

    const [students, total] =
      await Promise.all([

        studentRepository.getAllStudents(
          whereClause,
          skip,
          pageSize
        ),

        studentRepository.countStudents(
          whereClause
        ),
      ]);

    return {
      data: students,
      total,
      page,
      pageSize,

      totalPages:
        Math.ceil(
          total / pageSize
        ),
    };
  }

  // ====================================================
  // GET BY ID
  // ====================================================

  static async getStudentById(
    id: string
  ) {

    const student =
      await studentRepository
        .getStudentById(id);

    if (!student) {

      throw new ApiError(
        HTTP_STATUS.NOT_FOUND,

        ERROR_CODES.STUDENT_NOT_FOUND,

        ERROR_MESSAGES.STUDENT_NOT_FOUND
      );
    }

    return student;
  }

  // ====================================================
  // CREATE
  // ====================================================

  static async createStudent(
    data: any
  ) {

    const existingEmail =
      await studentRepository
        .findUserByEmail(
          data.email
        );

    if (existingEmail) {

      throw new ApiError(
        HTTP_STATUS.CONFLICT,

        ERROR_CODES.EMAIL_ALREADY_EXISTS,

        ERROR_MESSAGES.EMAIL_ALREADY_EXISTS
      );
    }

    const existingPhone =
      await studentRepository
        .findUserByPhone(
          data.phoneNumber
        );

    if (existingPhone) {

      throw new ApiError(
        HTTP_STATUS.CONFLICT,

        ERROR_CODES.PHONE_ALREADY_EXISTS,

        ERROR_MESSAGES.PHONE_ALREADY_EXISTS
      );
    }

    const hashedPassword =
      await bcrypt.hash(
        data.password,
        10
      );

    return studentRepository
      .createStudent({

        ...data,

        password:
          hashedPassword,
      });
  }

  // ====================================================
  // UPDATE
  // ====================================================

  static async updateStudent(
    id: string,
    data: any
  ) {

    await this.getStudentById(id);

    return studentRepository
      .updateStudent(
        id,
        data
      );
  }

  // ====================================================
  // DELETE
  // ====================================================

  static async deleteStudent(
    id: string
  ) {

    await this.getStudentById(id);

    return studentRepository
      .deleteStudent(id);
  }
}