
interface Circle {
  kind: "circle";   // 판별자
  radius: number;
}

interface Rectangle {
  kind: "rectangle"; // 판별자
  width: number;
  height: number;
}

interface Triangle {
  kind: "triangle";  // 판별자
  base: number;
  height: number;
}

type Shape = Circle | Rectangle | Triangle;


function getArea(shape: Shape): number {
  switch (shape.kind) {
    case "circle":
      // shape은 Circle — radius에 접근 가능
      return Math.PI * shape.radius ** 2;

    case "rectangle":
      // shape은 Rectangle — width, height에 접근 가능
      return shape.width * shape.height;

    case "triangle":
      // shape은 Triangle
      return (shape.base * shape.height) / 2;
  }
}
