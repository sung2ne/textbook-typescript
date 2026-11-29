
const value = "123";

const num = value as number; // 에러 발생
// Conversion of type 'string' to type 'number' may be a mistake...

// 해결 방법 1: 올바른 변환 함수 사용
const num1 = Number(value);
const num2 = parseInt(value, 10);

// 해결 방법 2: 정말로 단언이 필요하다면 (드물게)
const num3 = value as unknown as number; // "나는 확신한다"는 명시적 표현
