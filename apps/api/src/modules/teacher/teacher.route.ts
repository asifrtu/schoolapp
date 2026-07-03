import { Router } from "express";
import { authMiddleware, requireRole } from "../../middlewares/auth.middleware.js";
import { teacherController } from "../../controllers/teacher/teacher.controller.js";

const router = Router();

// All routes require authentication
router.use(authMiddleware);

router.get("/", teacherController.getAllTeachers);
router.post("/", requireRole("ADMIN"), teacherController.createTeacher);
router.get("/search", teacherController.searchTeachers);
router.get("/:id", teacherController.getTeacherById);
router.put("/:id", requireRole("ADMIN"), teacherController.updateTeacher);
router.delete("/:id", requireRole("ADMIN"), teacherController.deleteTeacher);

export default router;