
// 나쁜 패턴
const configBad: { [key: string]: any } = {
  timeout: 3000,
  retries: 3,
  debug: true,
};

// 좋은 패턴 — 값 타입을 명시
const config: Record<string, string | number | boolean> = {
  timeout: 3000,
  retries: 3,
  debug: true,
};

// 키를 제한 — 키마다 값 타입이 다르다면 interface { timeout: number; retries: number; debug: boolean }이 더 정확합니다
type ConfigKey = "timeout" | "retries" | "debug";
type ConfigValue = string | number | boolean;
const strictConfig: Record<ConfigKey, ConfigValue> = {
  timeout: 3000,
  retries: 3,
  debug: true,
};
