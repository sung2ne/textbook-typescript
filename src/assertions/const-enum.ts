
// enum 방식
enum DirectionEnum {
  Up = "UP",
  Down = "DOWN",
  Left = "LEFT",
  Right = "RIGHT",
}

// as const 방식 (권장)
const Direction = {
  Up: "UP",
  Down: "DOWN",
  Left: "LEFT",
  Right: "RIGHT",
} as const;

// as const 객체에서 값 타입 추출
type Direction = (typeof Direction)[keyof typeof Direction];
// "UP" | "DOWN" | "LEFT" | "RIGHT"

function move(direction: Direction) {
  console.log(`이동: ${direction}`);
}

move(Direction.Up);   // 정상
move("UP");           // 정상 — 리터럴 타입도 허용
// move("up");        // 오류 — 소문자는 타입 불일치
