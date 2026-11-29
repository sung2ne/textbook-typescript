
// .ts 파일 — 일반적인 문법
const identity = <T>(arg: T): T => arg;

// .tsx 파일에서는 JSX와 혼동 방지를 위해 쉼표를 추가하거나
// extends를 사용합니다
const identity2 = <T,>(arg: T): T => arg;
const identity3 = <T extends unknown>(arg: T): T => arg;
