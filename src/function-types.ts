
// 함수 타입 선언
type Formatter = (value: number) => string;
type Predicate<T> = (item: T) => boolean;

const formatCurrency: Formatter = (v) => `$${v.toFixed(2)}`;
const isPositive: Predicate<number> = (n) => n > 0;

// 함수를 받는 함수
function filter<T>(items: T[], predicate: Predicate<T>): T[] {
  return items.filter(predicate);
}

const numbers = [-3, -1, 0, 2, 5];
const positives = filter(numbers, isPositive);  // [2, 5]
