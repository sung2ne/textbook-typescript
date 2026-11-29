
// 전역 변수 선언 — 런타임에 전역 이름 APP_VERSION이 존재한다고 알림
// (declare var로 선언한 이름만 window.APP_VERSION으로도 읽을 수 있습니다)
declare const APP_VERSION: string;
declare const APP_ENV: "development" | "staging" | "production";

// 전역 함수 선언
declare function log(message: string, level?: "info" | "warn" | "error"): void;

// 전역 클래스 선언
declare class EventEmitter {
  on(event: string, listener: (...args: unknown[]) => void): this;
  off(event: string, listener: (...args: unknown[]) => void): this;
  emit(event: string, ...args: unknown[]): boolean;
}
