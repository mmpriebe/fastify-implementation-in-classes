import "@fastify/jwt";
import type { FastifyJWTOptions } from "@fastify/jwt";

declare module "fastify" {
  interface FastifyInstance {
    jwt: ReturnType<typeof import("@fastify/jwt").fastifyJWT>;
  }
}