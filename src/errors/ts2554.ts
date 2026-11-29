
function createPoint(x: number, y: number): { x: number; y: number } {
  return { x, y };
}

const point = createPoint(1); // 에러 발생: Expected 2 arguments, but got 1.

// 해결 방법 1: 누락된 인수 추가
const point1 = createPoint(1, 0);

// 해결 방법 2: 기본값으로 선택적 매개변수 만들기
function createPointWithDefault(x: number, y: number = 0) {
  return { x, y };
}
const point2 = createPointWithDefault(1); // 정상
