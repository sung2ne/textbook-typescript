
// T의 키 중 하나만 K로 받음
function getProperty<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key];
}

const user = { id: 1, name: "Alice", email: "alice@example.com" };

const name = getProperty(user, "name");  // string
const id = getProperty(user, "id");      // number
// getProperty(user, "phone");           // 오류 — phone은 user의 키가 아님

// 여러 키 선택
function pick<T, K extends keyof T>(obj: T, keys: K[]): Pick<T, K> {
  const result = {} as Pick<T, K>;
  keys.forEach((key) => {
    result[key] = obj[key];
  });
  return result;
}

const partial = pick(user, ["name", "email"]);
// { name: string; email: string }
