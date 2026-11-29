
// 인터페이스와 타입 별칭은 declare 없이도 됩니다
export interface User {
  id: number;
  name: string;
  email: string;
}

export type HttpMethod = "GET" | "POST" | "PUT" | "DELETE" | "PATCH";

// 함수는 구현 없이 서명만
export declare function fetchUser(id: number): Promise<User>;

// 클래스는 구현 없이 멤버만
export declare class ApiClient {
  constructor(baseUrl: string, apiKey: string);
  get<T>(path: string): Promise<T>;
  post<T>(path: string, body: unknown): Promise<T>;
}
