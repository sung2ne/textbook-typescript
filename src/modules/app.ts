
// named import
import { User, createUser, USER_ROLES, UserRole } from "./user";

// default import — 이름은 자유롭게 지정 가능
import UserService from "./user";

// 둘 다 함께
import UserService2, { createUser as makeUser } from "./user";

const service = new UserService();
const alice: User = createUser("Alice", "alice@example.com");
service.add(alice);

console.log(USER_ROLES); // ["admin", "editor", "viewer"]
