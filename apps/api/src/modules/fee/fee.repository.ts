import {
  prisma,
  Prisma,
} from "@school/db";

import { BaseRepository }
from "@/infrastructure/db/base.repository.js";

// ======================================================
// FEE REPOSITORY
// ======================================================

export class FeeRepository
  extends BaseRepository<
    typeof prisma.fee
  > {

  constructor() {
    super(prisma.fee);
  }

  // ====================================================
  // GET FEES BY STUDENT
  // ====================================================

  getFeesByStudent(
    studentId: string
  ) {

    return this.findMany({

      where: {
        studentId,
      },

      include: {
        payments: true,
      },

      orderBy: {
        dueDate: "desc",
      },
    });
  }

  // ====================================================
  // GET FEE BY ID
  // ====================================================

  getFeeById(
    id: string
  ) {

    return this.findUnique({

      where: { id },

      include: {
        student: {
          include: {
            user: true,
          },
        },

        payments: true,
      },
    });
  }

  // ====================================================
  // CREATE FEE
  // ====================================================

  createFee(
    data: Prisma.FeeCreateInput
  ) {

    return this.create({

      data,

      include: {
        student: {
          include: {
            user: true,
          },
        },

        payments: true,
      },
    });
  }

  // ====================================================
  // UPDATE FEE
  // ====================================================

  updateFee(
    id: string,
    data: Prisma.FeeUpdateInput
  ) {

    return this.update({

      where: { id },

      data,

      include: {
        payments: true,
      },
    });
  }

  // ====================================================
  // DELETE FEE
  // ====================================================

  deleteFee(id: string) {

    return this.delete({
      where: { id },
    });
  }

  // ====================================================
  // CREATE PAYMENT
  // ====================================================

  createPayment(
    tx: Prisma.TransactionClient,
    data: Prisma.FeePaymentCreateInput
  ) {

    return tx.feePayment.create({
      data,
    });
  }

  // ====================================================
  // UPDATE FEE STATUS
  // ====================================================

  updateFeeStatus(
    tx: Prisma.TransactionClient,
    feeId: string,
    status: any
  ) {

    return tx.fee.update({

      where: {
        id: feeId,
      },

      data: {
        status,
      },
    });
  }

  // ====================================================
  // GET PENDING FEES
  // ====================================================

  getPendingFees(
    skip: number,
    take: number
  ) {

    return this.findMany({

      where: {

        status: {

          in: [
            "PENDING",
            "PARTIALLY_PAID",
            "OVERDUE",
          ],
        },
      },

      skip,

      take,

      include: {

        student: {
          include: {
            user: true,
          },
        },

        payments: true,
      },

      orderBy: {
        dueDate: "asc",
      },
    });
  }

  // ====================================================
  // COUNT PENDING FEES
  // ====================================================

  countPendingFees() {

    return this.count({

      where: {

        status: {

          in: [
            "PENDING",
            "PARTIALLY_PAID",
            "OVERDUE",
          ],
        },
      },
    });
  }
}

export const feeRepository =
  new FeeRepository();