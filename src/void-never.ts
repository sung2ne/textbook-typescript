
// void: 반환값 없는 함수
function log(message: string): void {
  console.log(message);
}

// never: 절대 반환되지 않는 함수 (예외 던지기, 무한루프)
function fail(message: string): never {
  throw new Error(message);
}

function infiniteLoop(): never {
  while (true) {}
}
