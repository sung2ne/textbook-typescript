
// 나쁜 타입 — 너무 넓음
interface UserBad {
  role: string;       // "admin", "guest", "superuser" 등 뭐든 들어옴
  status: number;     // 1, 2, 3이 무엇인지 알 수 없음
  config: object;     // 어떤 프로퍼티가 있는지 알 수 없음
}

// 좋은 타입 — 충분히 좁음
type UserRole = "admin" | "editor" | "viewer";
type UserStatus = "active" | "inactive" | "suspended";

interface UserConfig {
  theme: "light" | "dark";
  language: "ko" | "en" | "ja";
  notifications: boolean;
}

interface User {
  role: UserRole;
  status: UserStatus;
  config: UserConfig;
}

// 이제 잘못된 값을 넣으면 컴파일 에러
const user: User = {
  role: "superuser", // 에러: "superuser"는 UserRole에 없음
  status: 1,         // 에러: 숫자는 UserStatus가 아님
  config: {},        // 에러: 필수 프로퍼티 누락
};
