import { Router } from "express";
import { authController } from "./auth.controller.js";
import { authMiddleware } from "@/middlewares/auth.middleware.js";

const authRoutes = Router();

authRoutes.post("/register", authController.register);
authRoutes.post("/login", authController.login);
authRoutes.get("/profile", authMiddleware, authController.getProfile);

export default authRoutes;