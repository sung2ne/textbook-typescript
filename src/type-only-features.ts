
// type만 가능한 것들

// 1. 유니온
type Result = "ok" | "error";

// 2. 인터섹션 (interface는 extends로 대체 가능하지만 type이 더 간결할 때가 있음)
type TypeA = { a: number };
type TypeB = { b: string };
type TypeC = { c: boolean };
type Combined = TypeA & TypeB & TypeC;

// 3. 튜플
type Pair<T, U> = [T, U];

// 4. 조건부 타입 (PART 04에서 다룸)
type IsString<T> = T extends string ? true : false;

// 5. 원시 타입 별칭
type ID = string | number;

// 6. typeof / keyof 활용
type SomeObject = { id: number; name: string };
const defaultConfig = { host: "localhost", port: 3000 };
type Keys = keyof SomeObject;
type Config = typeof defaultConfig;
