
declare function fetchData(): unknown;   // 예제용 선언

// any: 타입 검사 완전 비활성화
let raw: any = fetchData();
raw.toFixed();   // 에러 없음 — 런타임에서 터질 수 있음

// unknown: 안전한 any 대안
let data: unknown = fetchData();
data.toFixed();  // Error: 'data' is of type 'unknown'.

// 사용하려면 타입을 먼저 좁혀야 함
if (typeof data === "number") {
  data.toFixed(); // OK
}
