
// 배열의 요소 타입 추출
type ElementType<T> = T extends (infer E)[] ? E : never;

type S1 = ElementType<string[]>;          // string
type S2 = ElementType<[number, string]>;  // number | string
type S3 = ElementType<never[]>;           // never

// 중첩 배열 평탄화
type DeepFlatten<T> = T extends (infer E)[]
  ? E extends unknown[]
    ? DeepFlatten<E>
    : E
  : T;

type Nested = [[1, 2], [3, [4, 5]]];
type Flat = DeepFlatten<Nested>; // 1 | 2 | 3 | 4 | 5
