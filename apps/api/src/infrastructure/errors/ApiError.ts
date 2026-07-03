import {
  ErrorCode,
  HttpStatus,
} from "./error.types.js";

export class ApiError extends Error {

  constructor(
    public statusCode: HttpStatus,
    public code: ErrorCode,
    public message: string,
    public errors?: unknown
  ) {
    super(message);

    Error.captureStackTrace(
      this,
      this.constructor
    );
  }
}