
// T에 아무 제약이 없으면 length에 접근할 수 없음
function getLength<T>(arg: T): number {
  return arg.length; // 오류: Property 'length' does not exist on type 'T'
}

// length 속성이 있는 타입으로 제약
interface HasLength {
  length: number;
}

function getLength2<T extends HasLength>(arg: T): number {
  return arg.length; // 정상 — T는 length를 반드시 가짐
}

getLength2("hello");           // 5
getLength2([1, 2, 3]);         // 3
getLength2({ length: 10 });    // 10
// getLength2(42);             // 오류 — number는 length가 없음
