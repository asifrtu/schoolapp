import {
  Request,
  Response,
} from "express";

import { FeeService }
from "./fee.service.js";

import { asyncHandler }
from "@/infrastructure/handlers/asyncHandler.js";

import {
  successResponse,
  paginationResponse,
} from "@/infrastructure/http/api-response.js";

import { HTTP_STATUS }
from "@/infrastructure/http/http-status.js";

// ======================================================
// FEE CONTROLLER
// ======================================================

export const feeController = {

  // ====================================================
  // GET FEES BY STUDENT
  // ====================================================

  getFeesByStudent:
    asyncHandler(

      async (
        req: Request,
        res: Response
      ) => {

        const fees =
          await FeeService
            .getFeesByStudent(
              req.params.studentId
            );

        return successResponse({

          res,

          message:
            "Fees fetched successfully",

          data: fees,
        });
      }
    ),

  // ====================================================
  // CREATE FEE
  // ====================================================

  createFee:
    asyncHandler(

      async (
        req: Request,
        res: Response
      ) => {

        const fee =
          await FeeService
            .createFee(
              req.body
            );

        return successResponse({

          res,

          statusCode:
            HTTP_STATUS.CREATED,

          message:
            "Fee created successfully",

          data: fee,
        });
      }
    ),

  // ====================================================
  // UPDATE FEE
  // ====================================================

  updateFee:
    asyncHandler(

      async (
        req: Request,
        res: Response
      ) => {

        const fee =
          await FeeService
            .updateFee(
              req.params.id,
              req.body
            );

        return successResponse({

          res,

          message:
            "Fee updated successfully",

          data: fee,
        });
      }
    ),

  // ====================================================
  // DELETE FEE
  // ====================================================

  deleteFee:
    asyncHandler(

      async (
        req: Request,
        res: Response
      ) => {

        await FeeService
          .deleteFee(
            req.params.id
          );

        return successResponse({

          res,

          message:
            "Fee deleted successfully",
        });
      }
    ),

  // ====================================================
  // RECORD PAYMENT
  // ====================================================

  recordPayment:
    asyncHandler(

      async (
        req: Request,
        res: Response
      ) => {

        const payment =
          await FeeService
            .recordPayment(
              req.body
            );

        return successResponse({

          res,

          statusCode:
            HTTP_STATUS.CREATED,

          message:
            "Payment recorded successfully",

          data: payment,
        });
      }
    ),

  // ====================================================
  // GET PENDING FEES
  // ====================================================

  getPendingFees:
    asyncHandler(

      async (
        req: Request,
        res: Response
      ) => {

        const {
          page = 1,
          pageSize = 10,
        } = req.query;

        const result =
          await FeeService
            .getPendingFees(
              Number(page),
              Number(pageSize)
            );

        return paginationResponse({

          res,

          message:
            "Pending fees fetched successfully",

          data:
            result.data,

          meta: {

            page:
              result.page,

            limit:
              result.pageSize,

            total:
              result.total,

            totalPages:
              result.totalPages,
          },
        });
      }
    ),
};