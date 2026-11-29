
// any 버전
function getFirstAny(arr: any[]): any {
  return arr[0];
}
const first = getFirstAny([1, 2, 3]); // first: any

// 제네릭 버전
function getFirst<T>(arr: T[]): T | undefined {
  return arr[0];
}
const num = getFirst([1, 2, 3]);       // num: number | undefined
const str = getFirst(["a", "b", "c"]); // str: string | undefined

// 제약이 있는 제네릭
function getProperty<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key];
}

const user = { name: "Alice", age: 30 };
const name = getProperty(user, "name"); // string
const age = getProperty(user, "age");   // number
// getProperty(user, "email");          // 컴파일 에러 — 올바른 경고
