import { Response } from "express";

import { HTTP_STATUS } from "./http-status.js";

// ======================================================
// SUCCESS RESPONSE
// ======================================================

interface SuccessResponseOptions<T> {

  res: Response;

  message?: string;

  data?: T;

  statusCode?: number;
}

// ======================================================
// SUCCESS RESPONSE HANDLER
// ======================================================

export const successResponse = <T>({
  res,
  message = "Success",
  data,
  statusCode = HTTP_STATUS.OK,
}: SuccessResponseOptions<T>) => {

  return res.status(statusCode).json({
    success: true,
    message,
    data,
  });
};

// ======================================================
// PAGINATION RESPONSE
// ======================================================

interface PaginationMeta {

  page: number;

  limit: number;

  total: number;

  totalPages: number;
}

interface PaginationResponseOptions<T> {

  res: Response;

  message?: string;

  data: T;

  meta: PaginationMeta;

  statusCode?: number;
}

// ======================================================
// PAGINATION RESPONSE HANDLER
// ======================================================

export const paginationResponse = <T>({
  res,
  message = "Data fetched successfully",
  data,
  meta,
  statusCode = HTTP_STATUS.OK,
}: PaginationResponseOptions<T>) => {

  return res.status(statusCode).json({
    success: true,
    message,
    meta,
    data,
  });
};