
// 오버로드 시그니처 (구현 없음)
function format(value: string): string;
function format(value: number, decimals: number): string;
function format(value: Date): string;

// 구현 시그니처 — 외부에서는 보이지 않음
function format(
  value: string | number | Date,
  decimals?: number
): string {
  if (typeof value === "string") return value.trim();
  if (typeof value === "number") return value.toFixed(decimals ?? 2);
  return value.toISOString();
}

format("  hello  ");    // "hello"
format(3.14159, 2);     // "3.14"
format(new Date());     // ISO 문자열
