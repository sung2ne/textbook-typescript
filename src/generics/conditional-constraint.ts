
// 비교 가능한 타입으로 제약 — number | string | Date
type Comparable = number | string | Date;

function max<T extends Comparable>(a: T, b: T): T {
  return a > b ? a : b;
}

console.log(max(3, 7));                        // 7
console.log(max("apple", "banana"));           // "banana"
console.log(max(new Date("2024-01-01"), new Date("2025-01-01"))); // 2025년 날짜

// 정렬 가능한 배열
function sortArray<T extends Comparable>(arr: T[]): T[] {
  return [...arr].sort((a, b) => {
    if (a < b) return -1;
    if (a > b) return 1;
    return 0;
  });
}

console.log(sortArray([3, 1, 4, 1, 5]));           // [1, 1, 3, 4, 5]
console.log(sortArray(["banana", "apple", "cherry"])); // ["apple", "banana", "cherry"]
