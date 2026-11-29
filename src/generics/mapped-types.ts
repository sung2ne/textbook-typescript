
// { [K in keyof T]: 변환 }

// 모든 속성을 optional로 만들기
type MyPartial<T> = {
  [K in keyof T]?: T[K];
};

// 모든 속성을 required로 만들기
type MyRequired<T> = {
  [K in keyof T]-?: T[K]; // -?는 optional 제거
};

// 모든 속성을 readonly로 만들기
type MyReadonly<T> = {
  readonly [K in keyof T]: T[K];
};

// 모든 readonly 제거
type Mutable<T> = {
  -readonly [K in keyof T]: T[K];
};

interface User {
  id: number;
  name: string;
  email?: string;
}

type PartialUser = MyPartial<User>;
// { id?: number; name?: string; email?: string }

type RequiredUser = MyRequired<User>;
// { id: number; name: string; email: string }

type ReadonlyUser = MyReadonly<User>;
// { readonly id: number; readonly name: string; readonly email?: string }
