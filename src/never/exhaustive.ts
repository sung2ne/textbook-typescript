
// 유틸리티 함수 — 절대 호출되면 안 되는 코드 경로를 표시
function assertNever(value: never): never {
  throw new Error(`처리되지 않은 케이스: ${JSON.stringify(value)}`);
}

type Shape =
  | { kind: "circle"; radius: number }
  | { kind: "rectangle"; width: number; height: number }
  | { kind: "triangle"; base: number; height: number };

function getArea(shape: Shape): number {
  switch (shape.kind) {
    case "circle":
      return Math.PI * shape.radius ** 2;
    case "rectangle":
      return shape.width * shape.height;
    case "triangle":
      return (shape.base * shape.height) / 2;
    default:
      // shape.kind가 위 세 가지 중 하나가 아닌 경우는 없으므로
      // default에서 shape의 타입은 never
      return assertNever(shape);
  }
}
