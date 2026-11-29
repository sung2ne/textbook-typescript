
// 항상 throw — 반환값이 없으므로 never
function fail(message: string): never {
  throw new Error(message);
}

// 무한 루프 — 역시 never
function infiniteLoop(): never {
  while (true) {
    // ...
  }
}
