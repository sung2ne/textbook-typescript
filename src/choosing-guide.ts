
interface User { id: number; name: string }   // 예제용 선언

// interface를 선택하는 경우

// 1. 클래스가 구현(implements)해야 하는 계약
interface Repository<T> {
  findById(id: number): Promise<T | null>;
  save(entity: T): Promise<T>;
  delete(id: number): Promise<void>;
}

class UserRepository implements Repository<User> {
  async findById(id: number) { /* ... */ return null; }
  async save(user: User) { /* ... */ return user; }
  async delete(id: number) { /* ... */ }
}

// 2. 외부에 공개되는 API 타입 (라이브러리 작성 시 확장 가능)
export interface PluginOptions {
  timeout?: number;
  retries?: number;
}
