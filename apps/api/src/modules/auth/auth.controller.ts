import { Response } from "express";

import {
  loginSchema,
  registerSchema,
} from "@school/shared";

import { AuthService }
from "./auth.service.js";

import { asyncHandler }
from "@/infrastructure/handlers/asyncHandler.js";

import { successResponse }
from "@/infrastructure/http/api-response.js";

import { HTTP_STATUS }
from "@/infrastructure/http/http-status.js";

import { AuthRequest }
from "@/middlewares/auth.middleware.js";

// ======================================================
// AUTH CONTROLLER
// ======================================================

export const authController = {

  // ====================================================
  // REGISTER
  // ====================================================

  register: asyncHandler(
    async (req, res: Response) => {

      const result =
        await AuthService.register(req.body);

      return successResponse({
        res,

        statusCode:
          HTTP_STATUS.CREATED,

        message:
          "User registered successfully",

        data: result,
      });
    }
  ),

  // ====================================================
  // LOGIN
  // ====================================================

  login: asyncHandler(
    async (req, res: Response) => {

      const result =
        await AuthService.login(
          req.body.email,
          req.body.password
        );

      return successResponse({
        res,

        message:
          "Login successful",

        data: result,
      });
    }
  ),

  // ====================================================
  // PROFILE
  // ====================================================

  getProfile: asyncHandler(
    async (
      req: AuthRequest,
      res: Response
    ) => {

      const user =
        await AuthService.getProfile(
          req.user!.id
        );

      return successResponse({
        res,

        message:
          "Profile fetched successfully",

        data: user,
      });
    }
  ),
};