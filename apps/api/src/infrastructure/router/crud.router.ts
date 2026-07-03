import {
  Router,
  RequestHandler,
} from "express";

// ======================================================
// TYPES
// ======================================================

interface CrudController {

  getAll: RequestHandler;

  getById: RequestHandler;

  create: RequestHandler;

  update: RequestHandler;

  delete: RequestHandler;
}

interface CrudRouterOptions {

  controller: CrudController;

  middlewares?: RequestHandler[];

  createMiddlewares?: RequestHandler[];

  updateMiddlewares?: RequestHandler[];

  deleteMiddlewares?: RequestHandler[];

  extraRoutes?: (
    router: Router
  ) => void;
}

// ======================================================
// CRUD ROUTER FACTORY
// ======================================================

export const createCrudRouter = ({
  controller,

  middlewares = [],

  createMiddlewares = [],

  updateMiddlewares = [],

  deleteMiddlewares = [],

  extraRoutes,
}: CrudRouterOptions) => {

  const router = Router();

  // ====================================================
  // GLOBAL MIDDLEWARES
  // ====================================================

  router.use(...middlewares);

  // ====================================================
  // EXTRA ROUTES
  // ====================================================

  if (extraRoutes) {
    extraRoutes(router);
  }

  // ====================================================
  // CRUD ROUTES
  // ====================================================

  router.get(
    "/",
    controller.getAll
  );

  router.get(
    "/:id",
    controller.getById
  );

  router.post(
    "/",

    ...createMiddlewares,

    controller.create
  );

  router.put(
    "/:id",

    ...updateMiddlewares,

    controller.update
  );

  router.delete(
    "/:id",

    ...deleteMiddlewares,

    controller.delete
  );

  return router;
};