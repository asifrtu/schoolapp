import { ERROR_CODES } from "./error.codes.js";
import { HTTP_STATUS } from "../http/http-status.js";

// ======================================================
// ERROR CODE TYPE
// ======================================================

export type ErrorCode =
  (typeof ERROR_CODES)[keyof typeof ERROR_CODES];

// ======================================================
// HTTP STATUS TYPE
// ======================================================

export type HttpStatus =
  (typeof HTTP_STATUS)[keyof typeof HTTP_STATUS];

// ======================================================
// API ERROR RESPONSE
// ======================================================

export interface ApiErrorResponse {

  success: false;

  statusCode: HttpStatus;

  code: ErrorCode;

  message: string;

  errors?: unknown;

  stack?: string;
}

// ======================================================
// VALIDATION ERROR
// ======================================================

export interface ValidationErrorItem {

  field: string;

  message: string;
}

// ======================================================
// VALIDATION ERROR RESPONSE
// ======================================================

export interface ValidationErrorResponse
  extends ApiErrorResponse {

  errors: ValidationErrorItem[];
}

// ======================================================
// GENERIC ERROR DETAILS
// ======================================================

export interface ErrorDetails {

  message: string;

  code?: ErrorCode;

  statusCode?: HttpStatus;

  stack?: string;

  errors?: unknown;
}

// ======================================================
// ERROR MIDDLEWARE TYPE
// ======================================================

export interface AppError extends Error {

  statusCode?: HttpStatus;

  code?: ErrorCode;

  errors?: unknown;
}