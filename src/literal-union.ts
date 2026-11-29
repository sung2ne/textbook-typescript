
type Direction = "up" | "down" | "left" | "right";
type HttpStatus = 200 | 201 | 400 | 404 | 500;

function move(dir: Direction): void {
  console.log(`moving ${dir}`);
}

move("up");    // OK
move("fly");   // Error: Argument of type '"fly"' is not assignable to parameter of type 'Direction'.
