
type Direction = "north" | "south" | "east" | "west";
type Coin = 1 | 5 | 10 | 50 | 100 | 500;
type Toggle = true | false;  // boolean과 동일

function move(dir: Direction, steps: number): void {
  console.log(`moving ${dir} by ${steps}`);
}

move("north", 3);  // OK
move("up", 3);     // Error: Argument of type '"up"' is not assignable to parameter of type 'Direction'.

// 함수 반환 타입으로도 활용
function compare(a: number, b: number): -1 | 0 | 1 {
  if (a < b) return -1;
  if (a > b) return 1;
  return 0;
}
