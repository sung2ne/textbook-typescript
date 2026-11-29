
function map<T, U>(arr: T[], fn: (item: T) => U): U[] {
  return arr.map(fn);
}

const doubled = map([1, 2, 3], (n) => n * 2);           // number[]
const lengths = map(["hello", "world"], (s) => s.length); // number[]
const parsed = map(["1", "2", "3"], Number);             // number[]

function filter<T>(arr: T[], predicate: (item: T) => boolean): T[] {
  return arr.filter(predicate);
}

const evens = filter([1, 2, 3, 4, 5], (n) => n % 2 === 0); // number[]
