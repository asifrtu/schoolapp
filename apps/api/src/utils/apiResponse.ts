import { Response } from "express";
export class ApiResponse<T> {
  success: boolean;
  message: string;
  data?: T;

  constructor(success: boolean, message: string, data?: T) {
    this.success = success;
    this.message = message;
    this.data = data;
  }
}



export const sendSuccess = <T>(
  res: Response,
  message: string,
  data?: T,
  statusCode: number = 200
) => {
  return res.status(statusCode).json({
    success: true,
    message,
    data,
  });
};

export const sendError = (
  res: Response,
  message: string,
  statusCode: number = 500
) => {
  return res.status(statusCode).json({
    success: false,
    message,
  });
};


export const sendPaginated = <T>(
  res: Response,
  message: string,
  data: T[],
  meta: {
    page: number;
    limit: number;
    total: number;
  }
) => {
  return res.status(200).json({
    success: true,
    message,
    data,
    meta,
  });
};