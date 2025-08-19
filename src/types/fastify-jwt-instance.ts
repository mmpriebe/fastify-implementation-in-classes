import type { FastifyInstance } from "fastify";

export type FastifyJWTInstance = FastifyInstance & {
  jwt: {
    sign(payload: object, options?: object): string;
    verify(token: string): any;
  };
};