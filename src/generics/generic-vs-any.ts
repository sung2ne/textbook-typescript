
// any: 타입 정보 완전히 소실
function identityAny(arg: any): any {
  return arg;
}

const result = identityAny(42);
// result의 타입: any
// 어떤 메서드든 호출해도 컴파일 오류 없음 (위험)

// 제네릭: 타입 관계 보존
function identity<T>(arg: T): T {
  return arg;
}

const num = identity(42);
// num의 타입: 42 (const 변수라 리터럴 타입으로 추론됩니다. let num이면 number)
// number 메서드만 호출 가능

// 인자와 반환값의 타입이 같음을 보장
function swap<T, U>(pair: [T, U]): [U, T] {
  return [pair[1], pair[0]];
}

const swapped = swap([1, "hello"]); // [string, number]
// swapped[0]: string, swapped[1]: number — 정확하게 추론됨
