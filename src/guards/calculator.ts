
type Operand = number | string | { value: number };

function toNumber(operand: Operand): number {
  if (typeof operand === "number") {
    return operand;
  }

  if (typeof operand === "string") {
    const parsed = parseFloat(operand);
    if (isNaN(parsed)) {
      throw new Error(`숫자로 변환할 수 없습니다: ${operand}`);
    }
    return parsed;
  }

  // 객체 — { value: number }
  return operand.value;
}

function add(a: Operand, b: Operand): number {
  return toNumber(a) + toNumber(b);
}

console.log(add(1, 2));           // 3
console.log(add("3.5", 1.5));     // 5
console.log(add({ value: 10 }, 5)); // 15
