
function first<T>(arr: T[]): T | undefined {
  return arr[0];
}

const num = first([1, 2, 3]);       // num: number | undefined
const str = first(["a", "b", "c"]); // str: string | undefined
const bool = first([true, false]);  // bool: boolean | undefined
