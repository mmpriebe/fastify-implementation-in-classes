import { FastifyReply, FastifyRequest, type FastifyInstance } from "fastify";
import { LoginBodySchema, loginResponseSchema } from "../validators/AuthSchema.ts";
import jwt from "jsonwebtoken";

const SECRET = "supersecret"; 

export class AuthController {

  constructor(private readonly server: FastifyInstance) {}

  async login(Req: FastifyRequest<{ Body: LoginBodySchema }>, Reply: FastifyReply) {
    const { email, password } = Req.body;

    if (email === "marciano.priebe@gmail.com" && password === "123456") {
      const token = jwt.sign({ email }, SECRET, { expiresIn: "1h" });
      return { token };
    }

    return Reply.status(401).send({ message: "Credenciais inválidas" });
  }
}
