
// 특정 타입만 추출하는 유틸리티
type Extract2<T, U> = T extends U ? T : never;
type Exclude2<T, U> = T extends U ? never : T;

type Animals = "cat" | "dog" | "bird" | "fish";
type Pets = Extract2<Animals, "cat" | "dog">;     // "cat" | "dog"
type Wild = Exclude2<Animals, "cat" | "dog">;     // "bird" | "fish"

// 객체에서 특정 타입의 값을 가진 키만 추출
type KeysWithValueType<T, V> = {
  [K in keyof T]: T[K] extends V ? K : never;
}[keyof T];

interface Profile {
  id: number;
  name: string;
  email: string;
  age: number;
  isActive: boolean;
}

type StringKeys = KeysWithValueType<Profile, string>;
// "name" | "email"

type NumberKeys = KeysWithValueType<Profile, number>;
// "id" | "age"
