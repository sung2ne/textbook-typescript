
function isNotNull<T>(value: T | null | undefined): value is T {
  return value !== null && value !== undefined;
}

const items: (string | null | undefined)[] = ["a", null, "b", undefined, "c"];

// 5.5부터 단순한 조건은 타입 서술어가 자동으로 추론됨: (string | undefined)[]
const nullRemoved = items.filter((x) => x !== null);

// 직접 선언한 타입 가드 사용: string[]
const withoutNulls = items.filter(isNotNull);

console.log(withoutNulls); // ["a", "b", "c"]
