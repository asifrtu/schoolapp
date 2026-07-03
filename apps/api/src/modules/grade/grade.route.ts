import { Router } from "express";
import { authMiddleware, requireRole } from "../../middlewares/auth.middleware.js";
import { gradeController } from "../../controllers/grade/grade.controller.js";
const router = Router();

// All routes require authentication
router.use(authMiddleware);

router.post("/", requireRole("ADMIN", "TEACHER"), gradeController.createGrade);
router.get("/student/:studentId", gradeController.getGradesByStudent);
router.get("/exam/:examId", gradeController.getGradesByExam);
router.get("/report/:studentId", gradeController.getReportCard);
router.put("/:id", requireRole("ADMIN", "TEACHER"), gradeController.updateGrade);
router.delete("/:id", requireRole("ADMIN", "TEACHER"), gradeController.deleteGrade);

export default router;