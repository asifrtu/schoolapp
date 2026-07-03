import {
  Request,
  Response,
  NextFunction,
} from "express";

import { ZodError } from "zod";

import { ApiError } from "@/infrastructure/errors/ApiError.js";

import { HTTP_STATUS } from "@/infrastructure/http/http-status.js";

import { ERROR_CODES } from "@/infrastructure/errors/error.codes.js";

import { ERROR_MESSAGES } from "@/infrastructure/errors/error.messages.js";
import { ErrorCode, HttpStatus } from "@/infrastructure/errors/error.types.js";

// ======================================================
// GLOBAL ERROR HANDLER
// ======================================================

export const globalErrorHandler = (
  err: any,
  req: Request,
  res: Response,
  next: NextFunction
) => {

  // ====================================================
  // DEFAULT ERROR VALUES
  // ====================================================

  let statusCode: HttpStatus =
  HTTP_STATUS.INTERNAL_SERVER_ERROR;

  let code: ErrorCode =
    ERROR_CODES.INTERNAL_SERVER_ERROR;

  let message: string =
    ERROR_MESSAGES.INTERNAL_SERVER_ERROR;

  let errors: unknown = null;

  // ====================================================
  // 1. ZOD VALIDATION ERROR
  // ====================================================

  if (err instanceof ZodError) {

    statusCode =
      HTTP_STATUS.UNPROCESSABLE_ENTITY;

    code =
      ERROR_CODES.VALIDATION_ERROR;

    message =
      ERROR_MESSAGES.VALIDATION_ERROR;

    errors = err.errors.map((error) => ({
      field: error.path.join("."),
      message: error.message,
    }));
  }

  // ====================================================
  // 2. CUSTOM API ERROR
  // ====================================================

  else if (err instanceof ApiError) {

    statusCode = err.statusCode;

    code = err.code;

    message = err.message;

    errors = err.errors || null;
  }

  // ====================================================
  // 3. PRISMA UNIQUE CONSTRAINT
  // ====================================================

  else if (err.code === "P2002") {

    statusCode =
      HTTP_STATUS.CONFLICT;

    code =
      ERROR_CODES.DUPLICATE_ENTRY;

    message =
      ERROR_MESSAGES.DUPLICATE_ENTRY;
  }

  // ====================================================
  // 4. PRISMA RECORD NOT FOUND
  // ====================================================

  else if (err.code === "P2025") {

    statusCode =
      HTTP_STATUS.NOT_FOUND;

    code =
      ERROR_CODES.NOT_FOUND;

    message =
      ERROR_MESSAGES.DATA_NOT_FOUND;
  }

  // ====================================================
  // 5. JWT ERRORS
  // ====================================================

  else if (err.name === "JsonWebTokenError") {

    statusCode =
      HTTP_STATUS.UNAUTHORIZED;

    code =
      ERROR_CODES.INVALID_TOKEN;

    message =
      ERROR_MESSAGES.INVALID_TOKEN;
  }

  else if (err.name === "TokenExpiredError") {

    statusCode =
      HTTP_STATUS.UNAUTHORIZED;

    code =
      ERROR_CODES.TOKEN_EXPIRED;

    message =
      ERROR_MESSAGES.TOKEN_EXPIRED;
  }

  // ====================================================
  // FINAL ERROR RESPONSE
  // ====================================================

  return res.status(statusCode).json({

    success: false,

    statusCode,

    code,

    message,

    errors,

    ...(process.env.NODE_ENV ===
      "development" && {
      stack: err.stack,
    }),
  });
};