import {
  Request,
  Response,
  NextFunction,
} from "express";

import {
  HTTP_STATUS,
} from "@/infrastructure/http/http-status.js";

import {
  ERROR_MESSAGES,
} from "@/infrastructure/errors/error.messages.js";

// ======================================================
// NOT FOUND HANDLER
// ======================================================

export const notFoundHandler = (
  req: Request,
  res: Response,
  next: NextFunction
) => {

  return res.status(
    HTTP_STATUS.NOT_FOUND
  ).json({

    success: false,

    message:
      ERROR_MESSAGES.ROUTE_NOT_FOUND,

    path:
      req.originalUrl,
  });
};