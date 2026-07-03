import { Router }
from "express";

import { authController }
from "./auth.controller.js";

import {
  authMiddleware,
} from "@/middlewares/auth.middleware.js";

import { validateRequest }
from "@/middlewares/validate.middleware.js";

import {
  loginSchema,
  registerSchema,
} from "@school/shared";

// ======================================================
// ROUTES
// ======================================================

const authRoutes = Router();

// ======================================================
// AUTH
// ======================================================

authRoutes.post(
  "/register",

  validateRequest(
    registerSchema
  ),

  authController.register
);

authRoutes.post(
  "/login",

  validateRequest(
    loginSchema
  ),

  authController.login
);

// ======================================================
// PROFILE
// ======================================================

authRoutes.get(
  "/profile",

  authMiddleware,

  authController.getProfile
);

export default authRoutes;