
namespace Geometry {
  export interface Point {
    x: number;
    y: number;
  }

  export interface Circle {
    center: Point;
    radius: number;
  }

  export function distance(a: Point, b: Point): number {
    return Math.sqrt((a.x - b.x) ** 2 + (a.y - b.y) ** 2);
  }

  export function circleArea(circle: Circle): number {
    return Math.PI * circle.radius ** 2;
  }

  // 중첩 네임스페이스
  export namespace ThreeD {
    export interface Point3D {
      x: number;
      y: number;
      z: number;
    }

    export function distance3D(a: Point3D, b: Point3D): number {
      return Math.sqrt(
        (a.x - b.x) ** 2 + (a.y - b.y) ** 2 + (a.z - b.z) ** 2
      );
    }
  }
}

// 사용
const p1: Geometry.Point = { x: 0, y: 0 };
const p2: Geometry.Point = { x: 3, y: 4 };
console.log(Geometry.distance(p1, p2)); // 5

const p3d: Geometry.ThreeD.Point3D = { x: 0, y: 0, z: 0 };
