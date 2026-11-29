
type Shape = "circle" | "square" | "triangle";

function getArea(shape: Shape, size: number): number { // 에러 발생: triangle이 빠진 switch
  switch (shape) {
    case "circle":
      return Math.PI * size ** 2;
    case "square":
      return size ** 2;
    // triangle 빠짐
  }
}

// 해결 방법 1: 누락된 케이스 추가
function getAreaFixed(shape: Shape, size: number): number {
  switch (shape) {
    case "circle":
      return Math.PI * size ** 2;
    case "square":
      return size ** 2;
    case "triangle":
      return (Math.sqrt(3) / 4) * size ** 2;
  }
}

// 해결 방법 2: never로 완전성 강제
function assertNever(value: never): never {
  throw new Error(`처리되지 않은 케이스: ${String(value)}`);
}

function getAreaStrict(shape: Shape, size: number): number {
  switch (shape) {
    case "circle":
      return Math.PI * size ** 2;
    case "square":
      return size ** 2;
    case "triangle":
      return (Math.sqrt(3) / 4) * size ** 2;
    default:
      return assertNever(shape); // Shape에 새 값을 더하고 case를 빠뜨리면 여기서 컴파일 에러
  }
}
