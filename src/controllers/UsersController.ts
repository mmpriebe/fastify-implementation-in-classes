import { FastifyReply, FastifyRequest } from "fastify";
import UserService from "../services/UsersService.ts";
import { type CreateUserInput, type UserIdParamInput, type UserQueryInput } from "../validators/UserSchema.ts";
import { StatusCodes } from "http-status-codes";


class UserController {

  constructor(private readonly _userService: UserService) {}

  async getUsers(Req: FastifyRequest<{ Querystring: UserQueryInput }>, Replay: FastifyReply) {
    const users = await this._userService.findAll();

    if(Req.query.search) {
      return Replay.send(users.filter(u => u.name.includes(Req.query.search!)));
    }

    Replay.status(StatusCodes.OK).send(users);
  }

  async getUserById(Req: FastifyRequest<{ Params: UserIdParamInput }>, Replay: FastifyReply) {
    const user = await this._userService.findById(Req.params.id);

    if (!user) return Replay.status(StatusCodes.NOT_FOUND).send({ message: "User not found" });
    
    Replay.send(user);
  }

  async createUser(Req: FastifyRequest<{ Body: CreateUserInput }>, Replay: FastifyReply) {
    
    const user = await this._userService.create(Req.body.name);
    Replay.status(StatusCodes.CREATED).send(user);
  }

}

export default UserController;