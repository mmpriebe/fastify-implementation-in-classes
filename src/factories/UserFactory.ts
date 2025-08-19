import UserRepository from "../repositories/UserRepository.ts";
import UserService from "../services/UsersService.ts";
import UserController from "../controllers/UsersController.ts";

export default function UserControllerFactory() {
  const userRepository = new UserRepository();
  const userService = new UserService(userRepository);
  const userController = new UserController(userService);

  return {
    getUsers: userController.getUsers.bind(userController),
    getUser: userController.getUserById.bind(userController),
    createUser: userController.createUser.bind(userController)
  }
}