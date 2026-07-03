import {
  Prisma,
} from "@school/db";

import { ApiError }
from "@/infrastructure/errors/ApiError.js";

import { HTTP_STATUS }
from "@/infrastructure/http/http-status.js";

import { ERROR_CODES }
from "@/infrastructure/errors/error.codes.js";

import { ERROR_MESSAGES }
from "@/infrastructure/errors/error.messages.js";

import { TransactionManager }
from "@/infrastructure/database/transaction.js";

import { feeRepository }
from "./fee.repository.js";

// ======================================================
// FEE SERVICE
// ======================================================

export class FeeService {

  // ====================================================
  // GET FEES BY STUDENT
  // ====================================================

  static async getFeesByStudent(
    studentId: string
  ) {

    return feeRepository
      .getFeesByStudent(
        studentId
      );
  }

  // ====================================================
  // CREATE FEE
  // ====================================================

  static async createFee(
    data: Prisma.FeeCreateInput
  ) {

    return feeRepository
      .createFee(data);
  }

  // ====================================================
  // UPDATE FEE
  // ====================================================

  static async updateFee(
    id: string,
    data: Prisma.FeeUpdateInput
  ) {

    const fee =
      await feeRepository
        .getFeeById(id);

    if (!fee) {

      throw new ApiError(
        HTTP_STATUS.NOT_FOUND,

        ERROR_CODES.FEE_NOT_FOUND,

        ERROR_MESSAGES.FEE_NOT_FOUND
      );
    }

    return feeRepository
      .updateFee(
        id,
        data
      );
  }

  // ====================================================
  // DELETE FEE
  // ====================================================

  static async deleteFee(
    id: string
  ) {

    const fee =
      await feeRepository
        .getFeeById(id);

    if (!fee) {

      throw new ApiError(
        HTTP_STATUS.NOT_FOUND,

        ERROR_CODES.FEE_NOT_FOUND,

        ERROR_MESSAGES.FEE_NOT_FOUND
      );
    }

    return feeRepository
      .deleteFee(id);
  }

  // ====================================================
  // RECORD PAYMENT
  // ====================================================

  static async recordPayment(
    data: Prisma.FeePaymentCreateInput
  ) {

    return TransactionManager.execute(

      async (tx) => {

        const fee =
          await tx.fee.findUnique({

            where: {
              id: data.fee.connect?.id,
            },

            include: {
              payments: true,
            },
          });

        if (!fee) {

          throw new ApiError(
            HTTP_STATUS.NOT_FOUND,

            ERROR_CODES.FEE_NOT_FOUND,

            ERROR_MESSAGES.FEE_NOT_FOUND
          );
        }

        // ==============================================
        // CREATE PAYMENT
        // ==============================================

        const payment =
          await feeRepository
            .createPayment(
              tx,
              data
            );

        // ==============================================
        // CALCULATE TOTAL PAID
        // ==============================================

        const totalPaid =

          fee.payments.reduce(

            (sum, payment) =>
              sum + payment.amountPaid,

            0
          )

          +

          Number(data.amountPaid);

        // ==============================================
        // DETERMINE STATUS
        // ==============================================

        let status =
          "PENDING";

        if (
          totalPaid >= fee.amount
        ) {

          status = "PAID";
        }

        else if (

          totalPaid > 0

        ) {

          status =
            "PARTIALLY_PAID";
        }

        if (

          totalPaid < fee.amount

          &&

          new Date() > fee.dueDate

        ) {

          status = "OVERDUE";
        }

        // ==============================================
        // UPDATE STATUS
        // ==============================================

        await feeRepository
          .updateFeeStatus(
            tx,
            fee.id,
            status
          );

        return payment;
      }
    );
  }

  // ====================================================
  // GET PENDING FEES
  // ====================================================

  static async getPendingFees(
    page = 1,
    pageSize = 10
  ) {

    const skip =
      (page - 1) * pageSize;

    const [fees, total] =
      await Promise.all([

        feeRepository
          .getPendingFees(
            skip,
            pageSize
          ),

        feeRepository
          .countPendingFees(),
      ]);

    return {

      data: fees,

      total,

      page,

      pageSize,

      totalPages:
        Math.ceil(
          total / pageSize
        ),
    };
  }
}