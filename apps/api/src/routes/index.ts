import {
  Router,
} from "express";

// ======================================================
// ROUTES
// ======================================================

import authRoutes
from "@/modules/auth/auth.route.js";

import studentRoutes
from "@/modules/student/student.route.js";

import teacherRoutes
from "@/modules/teacher/teacher.route.js";

import attendanceRoutes
from "@/modules/attendance/attendance.route.js";

import feeRoutes
from "@/modules/fee/fee.route.js";

import examRoutes
from "@/modules/exam/exam.route.js";

import gradeRoutes
from "@/modules/grade/grade.route.js";

// ======================================================
// CONSTANTS
// ======================================================

import {
  API_ROUTES,
} from "@/constants/api.js";

// ======================================================
// ROUTER
// ======================================================

const router =
  Router();

// ======================================================
// REGISTER ROUTES
// ======================================================

router.use(
  API_ROUTES.AUTH,
  authRoutes
);

router.use(
  API_ROUTES.STUDENTS,
  studentRoutes
);

router.use(
  API_ROUTES.TEACHERS,
  teacherRoutes
);

router.use(
  API_ROUTES.ATTENDANCE,
  attendanceRoutes
);

router.use(
  API_ROUTES.FEES,
  feeRoutes
);

router.use(
  API_ROUTES.EXAMS,
  examRoutes
);

router.use(
  API_ROUTES.GRADES,
  gradeRoutes
);

export default router;