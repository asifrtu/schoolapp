import {
  Router,
} from "express";

import {
  authMiddleware,
  requireRole,
} from "@/middlewares/auth.middleware.js";

import { attendanceController }
from "./attendance.controller.js";

// ======================================================
// ROUTES
// ======================================================

const attendanceRoutes =
  Router();

// ======================================================
// GLOBAL MIDDLEWARE
// ======================================================

attendanceRoutes.use(
  authMiddleware
);

// ======================================================
// ROUTES
// ======================================================

attendanceRoutes.get(
  "/student/:studentId",
  attendanceController
    .getAttendanceByStudent
);

attendanceRoutes.get(
  "/class/:classId",
  attendanceController
    .getAttendanceByClass
);

attendanceRoutes.get(
  "/stats/:studentId",
  attendanceController
    .getAttendanceStats
);

attendanceRoutes.post(
  "/mark",

  requireRole(
    "ADMIN",
    "TEACHER"
  ),

  attendanceController
    .markAttendance
);

attendanceRoutes.post(
  "/bulk-mark",

  requireRole(
    "ADMIN",
    "TEACHER"
  ),

  attendanceController
    .bulkMarkAttendance
);

attendanceRoutes.delete(
  "/:id",

  requireRole(
    "ADMIN",
    "TEACHER"
  ),

  attendanceController
    .deleteAttendance
);

export default attendanceRoutes;