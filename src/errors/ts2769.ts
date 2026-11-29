
function double(value: string): string;
function double(value: number): number;
function double(value: string | number): string | number {
  if (typeof value === "string") return value.repeat(2);
  return value * 2;
}

double(true); // 에러 발생: No overload matches this call.

// 해결 방법: 지원하는 타입만 전달
double("hello"); // "hellohello"
double(5);       // 10

// 또는 오버로드에 boolean 추가
function doubleExtended(value: string): string;
function doubleExtended(value: number): number;
function doubleExtended(value: boolean): boolean;
function doubleExtended(value: string | number | boolean): string | number | boolean {
  if (typeof value === "string") return value.repeat(2);
  if (typeof value === "number") return value * 2;
  return !value;
}
