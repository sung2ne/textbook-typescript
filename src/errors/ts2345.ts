
function add(a: number, b: number): number {
  return a + b;
}

add("1", 2); // 에러 발생
// Argument of type 'string' is not assignable to parameter of type 'number'.

// 해결 방법 1: 인수 타입 수정
add(1, 2);

// 해결 방법 2: 함수 시그니처 수정 (의도적으로 문자열도 받으려면)
function addFlexible(a: number | string, b: number): number {
  return Number(a) + b;
}
