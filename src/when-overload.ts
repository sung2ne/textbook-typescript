
// 오버로드 불필요 — 반환 타입이 입력과 무관하면 유니온 하나로 충분
function isEmpty(value: string | unknown[]): boolean {
  return value.length === 0;
}

// 오버로드 필요 — 입력 타입에 따라 반환 타입이 달라질 때
function parse(input: string): number;
function parse(input: number): string;
function parse(input: string | number): string | number {
  return typeof input === "string" ? Number(input) : String(input);
}

const n = parse("42");   // number
const s = parse(42);     // string
