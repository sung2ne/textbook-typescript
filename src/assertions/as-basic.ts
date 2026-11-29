
// DOM 조작 — getElementById는 HTMLElement | null을 반환하지만
// id가 "canvas"인 요소가 HTMLCanvasElement임을 개발자가 확신할 때
const canvas = document.getElementById("canvas") as HTMLCanvasElement;
const ctx = canvas.getContext("2d"); // HTMLCanvasElement의 메서드 사용 가능

// JSON 파싱 — 결과가 any라서 검증 없이 원하는 타입을 붙일 수 있지만, 실제 값이 맞는지는 보장되지 않음
interface Config {
  apiUrl: string;
  timeout: number;
}

const rawConfig = JSON.parse(localStorage.getItem("config") ?? "{}") as Config;
