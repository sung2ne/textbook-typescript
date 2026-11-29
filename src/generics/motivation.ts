
// any 사용 — 타입 정보를 잃음
function firstAny(arr: any[]): any {
  return arr[0];
}

const result1 = firstAny([1, 2, 3]);
// result1의 타입은 any — number인 것을 TypeScript가 모름
result1.toFixed(2); // 오류 없음 (런타임 에러 위험)
result1.toUpperCase(); // 오류 없음 (런타임 에러 위험)

// 타입별 함수 작성 — 중복 발생
function firstNumber(arr: number[]): number {
  return arr[0];
}

function firstString(arr: string[]): string {
  return arr[0];
}
