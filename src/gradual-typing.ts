
// 응답 객체 response와 검증 함수 isApiUser는 이미 있다고 가정한 선언입니다
interface User {
  id: number;
  name: string;
}
declare const response: { data: unknown };
declare function isApiUser(value: unknown): value is User;

// as any — 최악
const userBad = response.data as any;

// as unknown as T — 의도를 명확히 표현
// "나는 이 데이터가 User라는 것을 알고 있고, 책임진다"
const user = response.data as unknown as User;

// 더 나은 방법 — 검증 함수와 함께
function assertIsUser(value: unknown): asserts value is User {
  if (!isApiUser(value)) {
    throw new Error("User 타입이 아닙니다.");
  }
}

assertIsUser(response.data);
// 이 아래부터 response.data는 User로 추론됨
