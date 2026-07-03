import {
  Router,
} from "express";

import {
  authMiddleware,
  requireRole,
} from "@/middlewares/auth.middleware.js";

import { feeController }
from "./fee.controller.js";

// ======================================================
// ROUTER
// ======================================================

const feeRoutes =
  Router();

// ======================================================
// GLOBAL MIDDLEWARE
// ======================================================

feeRoutes.use(
  authMiddleware
);

// ======================================================
// ROUTES
// ======================================================

feeRoutes.get(
  "/student/:studentId",
  feeController.getFeesByStudent
);

feeRoutes.get(
  "/pending",
  feeController.getPendingFees
);

feeRoutes.post(
  "/",

  requireRole(
    "ADMIN"
  ),

  feeController.createFee
);

feeRoutes.post(
  "/payment",

  requireRole(
    "ADMIN"
  ),

  feeController.recordPayment
);

feeRoutes.put(
  "/:id",

  requireRole(
    "ADMIN"
  ),

  feeController.updateFee
);

feeRoutes.delete(
  "/:id",

  requireRole(
    "ADMIN"
  ),

  feeController.deleteFee
);

export default feeRoutes;