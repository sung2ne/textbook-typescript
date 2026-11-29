
type A = { x: number };
type B = { y: string };

// 유니온 — A이거나 B (공통 프로퍼티만 접근 가능)
type AorB = A | B;
const v1: AorB = { x: 1 };           // OK
const v2: AorB = { y: "hi" };         // OK
const v3: AorB = { x: 1, y: "hi" };  // OK (A와 B 모두 만족)
// v3.x — 오류: v3는 AorB로 남아 있어 A와 B가 모두 가진 프로퍼티가 아니면 접근할 수 없음
// (v1·v2는 대입한 값으로 좁혀지므로 v1.x는 오류가 아님)

// 인터섹션 — A이면서 B (모든 프로퍼티 접근 가능)
type AandB = A & B;
const v4: AandB = { x: 1, y: "hi" };  // 반드시 둘 다 있어야 함
console.log(v4.x, v4.y);              // OK
