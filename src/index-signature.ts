
interface StringMap {
  [key: string]: string;
}

interface NumberDictionary {
  [key: string]: number;
  length: number;  // OK — number이므로 인덱스 시그니처와 호환
  name: string;    // Error — 인덱스 시그니처가 number를 요구하는데 string
}

const headers: StringMap = {
  "Content-Type": "application/json",
  "Authorization": "Bearer token",
};

headers["X-Custom"] = "value";  // OK
