
// 함수 타입에서 비동기 결과 추출
type AsyncReturnType<T extends (...args: any) => Promise<any>> =
  T extends (...args: any) => Promise<infer R> ? R : never;

// API 함수들
async function listUsers(): Promise<{ id: number; name: string }[]> {
  return [];
}

async function getUser(id: number): Promise<{ id: number; name: string; email: string }> {
  return { id, name: "", email: "" };
}

type UserList = AsyncReturnType<typeof listUsers>;
// { id: number; name: string }[]

type UserDetail = AsyncReturnType<typeof getUser>;
// { id: number; name: string; email: string }

// 생성자 파라미터 추출
type ConstructorParameters2<T extends new (...args: any) => any> =
  T extends new (...args: infer P) => any ? P : never;

class UserService {
  constructor(
    private readonly apiUrl: string,
    private readonly timeout: number
  ) {}
}

type UserServiceParams = ConstructorParameters2<typeof UserService>;
// [string, number]

const params: UserServiceParams = ["https://api.example.com", 3000];
const service = new UserService(...params);
