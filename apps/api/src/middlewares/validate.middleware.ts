import {
  Request,
  Response,
  NextFunction,
} from "express";

import {
  ZodError,
  ZodSchema,
} from "zod";

import { ApiError } from "@/infrastructure/errors/ApiError.js";

import { ERROR_CODES } from "@/infrastructure/errors/error.codes.js";

import { ERROR_MESSAGES } from "@/infrastructure/errors/error.messages.js";

import { HTTP_STATUS } from "@/infrastructure/http/http-status.js";

// ======================================================
// VALIDATE REQUEST MIDDLEWARE
// ======================================================

export const validateRequest =
  (schema: ZodSchema) =>
  async (
    req: Request,
    res: Response,
    next: NextFunction
  ) => {

    try {

      // ==================================================
      // PARSE & SANITIZE REQUEST BODY
      // ==================================================

      req.body = await schema.parseAsync(req.body);

      next();

    } catch (error) {

      // ==================================================
      // ZOD VALIDATION ERROR
      // ==================================================

      if (error instanceof ZodError) {

        return next(
          new ApiError(
            HTTP_STATUS.UNPROCESSABLE_ENTITY,

            ERROR_CODES.VALIDATION_ERROR,

            ERROR_MESSAGES.VALIDATION_ERROR,

            error.errors.map((err) => ({
              field: err.path.join("."),
              message: err.message,
            }))
          )
        );
      }

      // ==================================================
      // UNKNOWN ERROR
      // ==================================================

      return next(
        new ApiError(
          HTTP_STATUS.INTERNAL_SERVER_ERROR,

          ERROR_CODES.INTERNAL_SERVER_ERROR,

          ERROR_MESSAGES.INTERNAL_SERVER_ERROR
        )
      );
    }
  };