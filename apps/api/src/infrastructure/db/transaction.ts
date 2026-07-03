import {
  prisma,
  Prisma,
} from "@school/db";

// ======================================================
// TRANSACTION MANAGER
// ======================================================

export class TransactionManager {

  static async execute<T>(

    callback: (
      tx: Prisma.TransactionClient
    ) => Promise<T>

  ): Promise<T> {

    return prisma.$transaction(
      async (tx) => {

        return callback(tx);
      }
    );
  }
}