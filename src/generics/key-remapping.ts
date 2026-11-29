
// getter 메서드 이름 생성
type Getters<T> = {
  [K in keyof T as `get${Capitalize<string & K>}`]: () => T[K];
};

interface Config {
  host: string;
  port: number;
  debug: boolean;
}

type ConfigGetters = Getters<Config>;
// {
//   getHost: () => string;
//   getPort: () => number;
//   getDebug: () => boolean;
// }

// 특정 키 필터링 (값이 null 또는 undefined가 될 수 있는 키는 제거됨)
type NonNullableProperties<T> = {
  [K in keyof T as [T[K]] extends [NonNullable<T[K]>] ? K : never]: T[K];
};

interface MaybeUser {
  id: number;
  name: string | null;
  email: string | undefined;
  age: number;
}

type DefiniteUser = NonNullableProperties<MaybeUser>;
// { id: number; age: number }
