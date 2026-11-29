
type ToArray<T> = T extends unknown ? T[] : never;

// T = string | number에 적용되면
// (string extends unknown ? string[] : never) | (number extends unknown ? number[] : never)
// = string[] | number[]
type F = ToArray<string | number>; // string[] | number[]

// 분배를 막으려면 튜플로 감싸기
type ToArrayNonDist<T> = [T] extends [unknown] ? T[] : never;
type G = ToArrayNonDist<string | number>; // (string | number)[]

// 유용한 분배 타입들
type Flatten<T> = T extends Array<infer Item> ? Item : T;

type H = Flatten<string[]>;          // string
type I = Flatten<number[][]>;        // number[]
type J = Flatten<string>;            // string (배열이 아니면 그대로)
