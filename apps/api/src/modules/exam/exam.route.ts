import { Router } from "express";
import { examController } from "../../controllers/exam/exam.controller.js";
import { authMiddleware, requireRole } from "../../middlewares/auth.middleware.js";

const examRoutes = Router();

// All routes require authentication
examRoutes.use(authMiddleware);

examRoutes.get("/", examController.getAllExams);
examRoutes.post("/", requireRole("ADMIN", "TEACHER"), examController.createExam);
examRoutes.get("/:id", examController.getExamById);
examRoutes.put("/:id", requireRole("ADMIN", "TEACHER"), examController.updateExam);
examRoutes.delete("/:id", requireRole("ADMIN", "TEACHER"), examController.deleteExam);
examRoutes.post("/:id/enroll", requireRole("ADMIN", "TEACHER"), examController.enrollStudents);

export default examRoutes;