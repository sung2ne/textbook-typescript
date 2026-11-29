
// 공통 판별자(discriminant) 프로퍼티를 가진 타입들
interface Circle {
  kind: "circle";  // 리터럴 타입
  radius: number;
}

interface Rectangle {
  kind: "rectangle";
  width: number;
  height: number;
}

interface Triangle {
  kind: "triangle";
  base: number;
  height: number;
}

type Shape = Circle | Rectangle | Triangle;

function area(shape: Shape): number {
  switch (shape.kind) {
    case "circle":
      return Math.PI * shape.radius ** 2;  // shape: Circle
    case "rectangle":
      return shape.width * shape.height;   // shape: Rectangle
    case "triangle":
      return (shape.base * shape.height) / 2;  // shape: Triangle
  }
}

console.log(area({ kind: "circle", radius: 5 }));        // ~78.5
console.log(area({ kind: "rectangle", width: 4, height: 6 }));  // 24
