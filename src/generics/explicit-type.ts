
function createArray<T>(length: number, defaultValue: T): T[] {
  return Array(length).fill(defaultValue);
}

// 추론 — T = string
const strings = createArray(3, "hello"); // string[]

// 명시적 — T = number
const numbers = createArray<number>(5, 0); // number[]

// 추론에 맡겨도 boolean[]이지만, 타입을 직접 적어 의도를 드러낼 수도 있음
const flags = createArray<boolean>(3, false); // boolean[]
