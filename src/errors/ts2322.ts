
function getName(): string | undefined {
  return Math.random() > 0.5 ? "Alice" : undefined;
}

const name: string = getName(); // 에러 발생

// 해결 방법 1: 기본값 제공
const name1: string = getName() ?? "기본값";

// 해결 방법 2: 변수 타입 완화
const name2: string | undefined = getName();

// 해결 방법 3: 단언 (undefined가 절대 아님을 확신할 때)
const name3: string = getName()!; // non-null assertion
