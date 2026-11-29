
interface CreateUserRequest {
  name: string;
  email: string;
  role?: string;      // 없어도 됨
  avatarUrl?: string; // 없어도 됨
}

function createUser(req: CreateUserRequest): void {
  const role = req.role ?? "viewer";
  console.log(`Creating ${req.name} as ${role}`);
}

createUser({ name: "Alice", email: "alice@example.com" });
createUser({ name: "Bob", email: "bob@example.com", role: "admin" });
