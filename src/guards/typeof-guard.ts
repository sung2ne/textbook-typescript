
function formatValue(value: string | number): string {
  if (typeof value === "string") {
    // 이 블록 안에서 value의 타입은 string
    return value.toUpperCase();
  }
  // 이 블록에서는 number
  return value.toFixed(2);
}

console.log(formatValue("hello")); // "HELLO"
console.log(formatValue(3.14159)); // "3.14"
