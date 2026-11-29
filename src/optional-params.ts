
// 선택적 매개변수: ?를 붙임 — 반드시 필수 매개변수 뒤에 위치
function greet(name: string, greeting?: string): string {
  return `${greeting ?? "Hello"}, ${name}!`;
}

greet("Alice");           // "Hello, Alice!"
greet("Bob", "Hi");       // "Hi, Bob!"

// 기본값 — 선택적보다 더 명확
function createUser(name: string, role: string = "viewer") {
  return { name, role };
}

createUser("Alice");           // { name: "Alice", role: "viewer" }
createUser("Bob", "admin");    // { name: "Bob", role: "admin" }
