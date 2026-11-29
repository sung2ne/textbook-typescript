
enum Direction {
  Up,     // 0
  Down,   // 1
  Left,   // 2
  Right,  // 3
}

function move(dir: Direction): void {
  if (dir === Direction.Up) {
    console.log("moving up");
  }
}

move(Direction.Up);

// 문자열 enum — 디버깅 시 값이 의미 있음
enum Status {
  Pending = "PENDING",
  Active  = "ACTIVE",
  Closed  = "CLOSED",
}

const s: Status = Status.Active;
console.log(s);  // "ACTIVE"
