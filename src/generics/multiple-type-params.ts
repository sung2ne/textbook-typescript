
function pair<A, B>(first: A, second: B): [A, B] {
  return [first, second];
}

const p1 = pair(1, "hello");          // [number, string]
const p2 = pair(true, { id: 1 });     // [boolean, { id: number }]

// 객체로 묶기
function zip<K extends string, V>(key: K, value: V): Record<K, V> {
  return { [key]: value } as Record<K, V>;
}

const obj = zip("name", "Alice"); // { name: string }
