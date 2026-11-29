
interface Logger {
  // 메서드 시그니처
  log(message: string): void;
  warn(message: string): void;

  // 함수 프로퍼티 타입 (미묘한 차이 있음)
  error: (message: string) => void;
}

const consoleLogger: Logger = {
  log: (msg) => console.log(msg),
  warn: (msg) => console.warn(msg),
  error: (msg) => console.error(msg),
};
