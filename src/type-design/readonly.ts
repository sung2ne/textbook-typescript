
// Before — 실수로 수정 가능
interface ConfigBefore {
  apiUrl: string;
  timeout: number;
  features: string[];
}

// After — 수정 불가
interface Config {
  readonly apiUrl: string;
  readonly timeout: number;
  readonly features: readonly string[];
}

const config: Config = {
  apiUrl: "https://api.example.com",
  timeout: 3000,
  features: ["auth", "analytics"],
};

config.apiUrl = "https://other.com"; // 에러: 읽기 전용 프로퍼티
config.features.push("debug");       // 에러: 읽기 전용 배열

// Readonly 유틸리티 타입
interface Settings {
  theme: "light" | "dark";
  language: string;
}

type FrozenSettings = Readonly<Settings>;
const settings: FrozenSettings = { theme: "light", language: "ko" };
settings.theme = "dark"; // 에러
