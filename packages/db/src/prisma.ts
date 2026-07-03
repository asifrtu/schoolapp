import {
  PrismaClient,
} from "@prisma/client";

// ======================================================
// GLOBAL
// ======================================================

declare global {

  // eslint-disable-next-line no-var
  var prisma:
    | PrismaClient
    | undefined;
}

// ======================================================
// PRISMA CLIENT
// ======================================================

const prisma =
  globalThis.prisma ??

  new PrismaClient({

    log:
      process.env.NODE_ENV ===
      "development"

        ? [
            "query",
            "warn",
            "error",
          ]

        : ["error"],
  });

// ======================================================
// SINGLETON
// ======================================================

if (
  process.env.NODE_ENV !==
  "production"
) {

  globalThis.prisma =
    prisma;
}

// ======================================================
// EXPORT
// ======================================================

export default prisma;