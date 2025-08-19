import type { FastifyJWTInstance } from "../types/fastify-jwt-instance.ts";
import { AuthController } from "../controllers/AuthController.ts";

export const AuthControllerFactory = (server: FastifyJWTInstance) => {
  return new AuthController(server);
};