
// 나쁜 예시 — any로 만들어서 모든 검사를 우회
function badExample(data: unknown) {
  const user = data as any; // 모든 타입 검사 무력화
  console.log(user.name.toUpperCase()); // 런타임 에러 가능
}

// 나쁜 예시 — 관련 없는 타입으로 단언 (이중 단언)
const value = 42 as unknown as string; // 컴파일은 통과하지만 의미 없음
console.log(value.toUpperCase()); // 런타임 에러

// 좋은 예시 — 타입 가드로 대체
function goodExample(data: unknown) {
  if (
    typeof data === "object" &&
    data !== null &&
    "name" in data &&
    typeof data.name === "string"
  ) {
    console.log(data.name.toUpperCase()); // 안전
  }
}
