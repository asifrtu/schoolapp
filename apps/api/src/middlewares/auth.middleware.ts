import {
  Request,
  Response,
  NextFunction,
} from "express";

import jwt, {
  JwtPayload,
} from "jsonwebtoken";

import config from "@/config/index.js";

import { ApiError } from "@/infrastructure/errors/ApiError.js";

import { HTTP_STATUS }
from "@/infrastructure/http/http-status.js";

import { ERROR_CODES }
from "@/infrastructure/errors/error.codes.js";

import { ERROR_MESSAGES }
from "@/infrastructure/errors/error.messages.js";

// ======================================================
// AUTH REQUEST
// ======================================================

export interface AuthUser
  extends JwtPayload {

  id: string;

  email: string;

  role: string;
}

export interface AuthRequest
  extends Request {

  user?: AuthUser;
}

// ======================================================
// AUTH MIDDLEWARE
// ======================================================

export const authMiddleware = (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {

  try {

    // ==================================================
    // GET TOKEN
    // ==================================================

    const authHeader =
      req.headers.authorization;

    if (
      !authHeader ||
      !authHeader.startsWith("Bearer ")
    ) {

      return next(
        new ApiError(
          HTTP_STATUS.UNAUTHORIZED,

          ERROR_CODES.UNAUTHORIZED,

          ERROR_MESSAGES.LOGIN_REQUIRED
        )
      );
    }

    const token =
      authHeader.split(" ")[1];

    // ==================================================
    // VERIFY TOKEN
    // ==================================================

    const decoded = jwt.verify(
      token,
      config.JWT_SECRET
    ) as AuthUser;

    // ==================================================
    // ATTACH USER
    // ==================================================

    req.user = decoded;

    next();

  } catch (error: any) {

    // ==================================================
    // TOKEN EXPIRED
    // ==================================================

    if (
      error.name ===
      "TokenExpiredError"
    ) {

      return next(
        new ApiError(
          HTTP_STATUS.UNAUTHORIZED,

          ERROR_CODES.TOKEN_EXPIRED,

          ERROR_MESSAGES.TOKEN_EXPIRED
        )
      );
    }

    // ==================================================
    // INVALID TOKEN
    // ==================================================

    return next(
      new ApiError(
        HTTP_STATUS.UNAUTHORIZED,

        ERROR_CODES.INVALID_TOKEN,

        ERROR_MESSAGES.INVALID_TOKEN
      )
    );
  }
};

// ======================================================
// ROLE-BASED AUTHORIZATION
// ======================================================

export const requireRole =
  (...roles: string[]) =>
  (
    req: AuthRequest,
    res: Response,
    next: NextFunction
  ) => {

    // ==================================================
    // USER NOT FOUND
    // ==================================================

    if (!req.user) {

      return next(
        new ApiError(
          HTTP_STATUS.UNAUTHORIZED,

          ERROR_CODES.UNAUTHORIZED,

          ERROR_MESSAGES.UNAUTHORIZED
        )
      );
    }

    // ==================================================
    // ROLE CHECK
    // ==================================================

    if (
      !roles.includes(req.user.role)
    ) {

      return next(
        new ApiError(
          HTTP_STATUS.FORBIDDEN,

          ERROR_CODES.FORBIDDEN,

          ERROR_MESSAGES.FORBIDDEN
        )
      );
    }

    next();
  };