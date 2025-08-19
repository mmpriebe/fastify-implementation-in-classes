import { FastifyInstance } from "fastify";
import { AuthControllerFactory } from "../factories/AuthFactory.ts";
import { loginBodySchema, loginResponseSchema, loginErrorResponseSchema } from "../validators/AuthSchema.ts";

export async function authRoutes(fastify: FastifyInstance) {
  const server = fastify.withTypeProvider();
  const controller = AuthControllerFactory(server);

  server.post("/login", {
    schema: {
      description: "Faz login e retorna um token JWT",
      body: loginBodySchema,
      response: {
        200: loginResponseSchema,
        401: loginErrorResponseSchema,
      },
    },
    handler: controller.login.bind(controller),
  });
}
