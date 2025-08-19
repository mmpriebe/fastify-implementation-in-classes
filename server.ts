import Fastify from "fastify"; 
import swagger from "@fastify/swagger";
import swaggerUI from "@fastify/swagger-ui";
import { userRoutes } from './src/routes/UserRoutes.ts';
import { authRoutes } from './src/routes/AuthRoutes.ts';
import { serializerCompiler, validatorCompiler } from 'fastify-type-provider-zod';
import { ZodTypeProvider } from "fastify-type-provider-zod";
import fastifyJwt from "@fastify/jwt";


const server = Fastify({logger: true});

await server.register(fastifyJwt, { secret: "supersecret" });

server.setValidatorCompiler(validatorCompiler);
server.setSerializerCompiler(serializerCompiler);

server.withTypeProvider<ZodTypeProvider>();

server.decorate(
  "authenticate",
  async (request: any, reply: any) => {
    try {
      await request.jwtVerify();
    } catch (err) {
      return reply.send(err);
    }
  }
);

await server.register(swagger, {
    openapi: {
      info: {
        title: "API Example",
        description: "API de usuários com Fastify + TS + Zod",
        version: "1.0.0",
      },
    },
  });

await server.register(swaggerUI, {
  routePrefix: "/docs",
  uiConfig: {
    docExpansion: "list",
    deepLinking: false,
  },
});


server.register(userRoutes);

await server.register(async (f) => {
  const fz = f.withTypeProvider();
  await authRoutes(fz);
});

server.listen({port: 3000}).then(() => {
  console.log("🚀 Server running at http://localhost:3000");
  console.log("📖 Swagger docs: http://localhost:3000/docs");
})