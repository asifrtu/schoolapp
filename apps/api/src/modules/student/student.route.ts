import {
  studentSchema,
  updateStudentSchema,
} from "@school/shared";

import {
  authMiddleware,
  requireRole,
} from "@/middlewares/auth.middleware.js";

import { validateRequest }
from "@/middlewares/validate.middleware.js";

import { createCrudRouter }
from "@/infrastructure/router/crud.router.js";

import { studentController }
from "./student.controller.js";

// ======================================================
// STUDENT ROUTES
// ======================================================

const studentRoutes =
  createCrudRouter({

    controller: {

      getAll:
        studentController.getAllStudents,

      getById:
        studentController.getStudentById,

      create:
        studentController.createStudent,

      update:
        studentController.updateStudent,

      delete:
        studentController.deleteStudent,
    },

    // ==================================================
    // GLOBAL MIDDLEWARES
    // ==================================================

    middlewares: [
      authMiddleware,
    ],

    // ==================================================
    // CREATE
    // ==================================================

    createMiddlewares: [

      requireRole(
        "ADMIN",
        "TEACHER"
      ),

      validateRequest(
        studentSchema
      ),
    ],

    // ==================================================
    // UPDATE
    // ==================================================

    updateMiddlewares: [

      requireRole(
        "ADMIN",
        "TEACHER"
      ),

      validateRequest(
        updateStudentSchema
      ),
    ],

    // ==================================================
    // DELETE
    // ==================================================

    deleteMiddlewares: [

      requireRole(
        "ADMIN"
      ),
    ],

    // ==================================================
    // EXTRA ROUTES
    // ==================================================

    extraRoutes(router) {

      router.get(
        "/search",

        studentController.searchStudents
      );
    },
  });

export default studentRoutes;