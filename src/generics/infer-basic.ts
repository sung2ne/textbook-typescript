
// 함수의 반환 타입 추출
type ReturnType2<T> = T extends (...args: any[]) => infer R ? R : never;

function greet(name: string): string {
  return `Hello, ${name}`;
}

function getUser(id: number): { id: number; name: string } {
  return { id, name: "Alice" };
}

type GreetReturn = ReturnType2<typeof greet>;   // string
type UserReturn = ReturnType2<typeof getUser>;  // { id: number; name: string }

// 함수의 첫 번째 매개변수 타입 추출
type FirstParam<T> = T extends (first: infer P, ...rest: any[]) => any ? P : never;

type P1 = FirstParam<typeof greet>;   // string
type P2 = FirstParam<typeof getUser>; // number

// 함수의 모든 매개변수 타입 추출
type Parameters2<T> = T extends (...args: infer P) => any ? P : never;

function createUser(name: string, age: number, email: string): void {}
type CreateUserParams = Parameters2<typeof createUser>; // [name: string, age: number, email: string]
