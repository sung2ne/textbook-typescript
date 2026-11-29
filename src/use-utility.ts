
interface User {
  id: number;
  name: string;
  email: string;
  password: string;
  createdAt: Date;
}

// 생성 시 필요한 필드만 (id, createdAt 제외)
type CreateUserInput = Omit<User, "id" | "createdAt">;

// 수정 시 모든 필드 선택적
type UpdateUserInput = Partial<Omit<User, "id" | "createdAt">>;

// API 응답 — 비밀번호 제외
type PublicUser = Omit<User, "password">;

// 검색 조건 — 특정 필드만
type UserFilter = Pick<User, "name" | "email">;

function createUser(input: CreateUserInput): User {
  return {
    ...input,
    id: Date.now(),
    createdAt: new Date(),
  };
}
