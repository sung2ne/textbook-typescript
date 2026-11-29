
// 기본 튜플
type Point = [number, number];
const origin: Point = [0, 0];
const p: Point = [3, 4];

// 레이블 튜플 (TypeScript 4.0+) — 가독성 향상
type RGB = [red: number, green: number, blue: number];
const white: RGB = [255, 255, 255];

// 구조 분해와 함께 사용
const [x, y] = p;
console.log(x, y);  // 3 4

// 선택적 요소
type Flexible = [string, number, boolean?];
const a: Flexible = ["Alice", 30];
const b: Flexible = ["Bob", 25, true];
