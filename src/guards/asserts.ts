
function assertIsString(value: unknown): asserts value is string {
  if (typeof value !== "string") {
    throw new Error(`string이 필요하지만 ${typeof value}가 전달됨`);
  }
}

function assertIsNonNull<T>(value: T | null | undefined): asserts value is T {
  if (value === null || value === undefined) {
    throw new Error("값이 null 또는 undefined입니다");
  }
}

function processConfig(apiKey: unknown) {
  assertIsString(apiKey);
  // 여기서부터 apiKey는 string — 문자열이 아니면 위에서 에러가 발생합니다
  console.log(`API Key: ${apiKey.toUpperCase()}`);
}

function focusInput(id: string) {
  const el = document.getElementById(id); // HTMLElement | null
  assertIsNonNull(el);
  // 여기서부터 el은 HTMLElement
  el.focus();
}
