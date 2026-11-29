
// as const 없이
const config1 = {
  endpoint: "/api/users",
  method: "GET",
  timeout: 3000,
};
// config1.method의 타입: string (넓은 타입)
// config1.timeout의 타입: number

// as const 사용
const config2 = {
  endpoint: "/api/users",
  method: "GET",
  timeout: 3000,
} as const;
// config2.method의 타입: "GET" (리터럴 타입)
// config2.timeout의 타입: 3000 (리터럴 타입)
// 모든 속성이 readonly
