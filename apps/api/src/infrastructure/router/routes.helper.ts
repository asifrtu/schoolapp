import {
  Router,
  RequestHandler,
} from "express";

// ======================================================
// TYPES
// ======================================================

type HttpMethod =
  | "get"
  | "post"
  | "put"
  | "patch"
  | "delete";

interface RouteConfig {

  method: HttpMethod;

  path: string;

  middlewares?: RequestHandler[];

  handler: RequestHandler;
}

// ======================================================
// ROUTE FACTORY
// ======================================================

export const createRoutes = (
  routes: RouteConfig[]
) => {

  const router = Router();

  routes.forEach((route) => {

    router[route.method](

      route.path,

      ...(route.middlewares || []),

      route.handler
    );
  });

  return router;
};