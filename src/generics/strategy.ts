
interface Sorter<T> {
  sort(items: T[]): T[];
  compare(a: T, b: T): number;
}

class NumberSorter implements Sorter<number> {
  sort(items: number[]): number[] {
    return [...items].sort(this.compare);
  }

  compare(a: number, b: number): number {
    return a - b;
  }
}

class StringSorter implements Sorter<string> {
  sort(items: string[]): string[] {
    return [...items].sort(this.compare);
  }

  compare(a: string, b: string): number {
    return a.localeCompare(b);
  }
}

function sortAndFirst<T>(items: T[], sorter: Sorter<T>): T | undefined {
  const sorted = sorter.sort(items);
  return sorted[0];
}

const smallest = sortAndFirst([3, 1, 4, 1, 5], new NumberSorter()); // 1
const first = sortAndFirst(["banana", "apple", "cherry"], new StringSorter()); // "apple"
