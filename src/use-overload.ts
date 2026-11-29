
// any 버전
function formatAny(value: any): any {
  if (typeof value === "number") return value.toFixed(2);
  if (typeof value === "Date") return value.toISOString(); // 오류: typeof의 결과에 "Date"는 없음
  return String(value);
}

// 유니온 매개변수 버전 — 반환 타입이 같으므로 오버로드 없이 충분
function format(value: number | Date | string): string {
  if (typeof value === "number") return value.toFixed(2);
  if (value instanceof Date) return value.toISOString();
  return value;
}

const price = format(1234.5);    // string
const date = format(new Date()); // string
const text = format("hello");    // string
