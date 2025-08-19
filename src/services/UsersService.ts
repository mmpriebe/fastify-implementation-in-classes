import { randomUUID } from "crypto";
import UserRepository from "../repositories/UserRepository.ts";

class UserService {

  constructor(private readonly _userRepository: UserRepository) {}

  async findAll() {
    return this._userRepository.findAll();
  }

  async findById(id: string) {
    return this._userRepository.findById(id);
  }

  async create(name: string) {
    const userAdicionado = {
      id: randomUUID(),
      name: name
    }
    return this._userRepository.create(userAdicionado)
  }
}


export default UserService;