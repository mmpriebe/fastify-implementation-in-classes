

class UserRepository {
  private users = [
    { id: "9de1f882-1a32-4b95-a413-83eea27e20ca", name: "Marciano Priebe" },
    { id: "b34bed5c-7a38-4443-9242-8965e4fc13f3", name: "Anelise Nerike" },
  ];

  async findAll() {
    return this.users;
  }

  async findById(id: string) {
    return this.users.find((user) => user.id === id) || null;
  }

  async create(data: { id: string, name: string}) {
    this.users.push(data);
    return data;
  }
}

export default UserRepository;