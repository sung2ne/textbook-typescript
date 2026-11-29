
// Promise를 풀어서 내부 타입 얻기
type Awaited2<T> = T extends Promise<infer U> ? Awaited2<U> : T;

type R1 = Awaited2<Promise<string>>;           // string
type R2 = Awaited2<Promise<Promise<number>>>;  // number

// 실용적인 활용 — async 함수 반환 타입
async function fetchUser(id: number) {
  return { id, name: "Alice", email: "alice@example.com" };
}

type FetchUserResult = Awaited2<ReturnType<typeof fetchUser>>;
// { id: number; name: string; email: string }
