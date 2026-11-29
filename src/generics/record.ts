
// Record: 키와 값의 타입을 지정하는 객체 타입
type MyRecord<K extends keyof any, V> = {
  [P in K]: V;
};

// 사용 예시
type StatusMap = MyRecord<"active" | "inactive" | "pending", number>;
// { active: number; inactive: number; pending: number }

type Config = MyRecord<string, string | number | boolean>;
// { [x: string]: string | number | boolean }

// 실전: 에러 코드 맵
const errorMessages: Record<number, string> = {
  400: "잘못된 요청입니다",
  401: "인증이 필요합니다",
  403: "권한이 없습니다",
  404: "리소스를 찾을 수 없습니다",
  500: "서버 오류가 발생했습니다",
};

// 실전: 설정 객체 타입
type Environment = "development" | "staging" | "production";

const dbConfig: Record<Environment, { host: string; port: number }> = {
  development: { host: "localhost", port: 5432 },
  staging: { host: "staging.db.example.com", port: 5432 },
  production: { host: "prod.db.example.com", port: 5432 },
};
