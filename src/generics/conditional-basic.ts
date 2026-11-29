
// T extends U ? X : Y
// T가 U에 할당 가능하면 X, 아니면 Y

type IsString<T> = T extends string ? "yes" : "no";

type A = IsString<string>;   // "yes"
type B = IsString<number>;   // "no"
type C = IsString<"hello">;  // "yes" — string 리터럴도 string에 할당 가능

// 실용적인 예시
type NonNullable2<T> = T extends null | undefined ? never : T;

type D = NonNullable2<string | null>;  // string
type E = NonNullable2<number | undefined>; // number
