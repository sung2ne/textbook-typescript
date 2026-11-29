
// 선언식
function add(a: number, b: number): number {
  return a + b;
}

// 화살표 함수
const multiply = (a: number, b: number): number => a * b;

// 반환 타입 추론 — 간단한 함수는 생략 가능
const subtract = (a: number, b: number) => a - b;  // number로 추론
