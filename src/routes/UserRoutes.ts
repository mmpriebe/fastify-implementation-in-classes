import { FastifyInstance } from "fastify";
import UserControllerFactory  from "../factories/UserFactory.ts";
import { createUserSchema, userIdParamSchema, userQuerySchema, userListResponseSchema  } from "../validators/UserSchema.ts";

export async function userRoutes(fastify: FastifyInstance) {
  const controller = UserControllerFactory();

  fastify.get("/users",
    {
      schema: {
        querystring: userQuerySchema,
        response: {
          200: userListResponseSchema.array(),
        },
      },
      
    },
    controller.getUsers
  );

  fastify.get("/users/:id",
    {
      schema: {
        params: userIdParamSchema,
        response: {
          200: createUserSchema,
        },
      },
    },
    controller.getUser
  );

  fastify.post("/users",
    {
      schema: {
        body: createUserSchema,
        response: {
          201: createUserSchema,
        },
      },
    },
    controller.createUser
  );
}