
type Shape =
  | { kind: "circle"; radius: number }
  | { kind: "rectangle"; width: number; height: number }
  | { kind: "triangle"; base: number; height: number }
  | { kind: "pentagon"; sides: number; sideLength: number }; // 새로 추가

// 위의 getArea 함수는 이제 컴파일 오류 발생:
// Argument of type '{ kind: "pentagon"; sides: number; sideLength: number; }'
// is not assignable to parameter of type 'never'.
