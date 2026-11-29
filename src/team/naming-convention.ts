
// 타입과 인터페이스 — PascalCase
interface OrderItem { /* ... */ }
type PaymentMethod = "card" | "transfer";

// 제네릭 타입 매개변수 — 단일 대문자 또는 설명적 PascalCase
function identity<T>(value: T): T { return value; }
function mapArray<TItem, TResult>(arr: TItem[], fn: (item: TItem) => TResult): TResult[] {
  return arr.map(fn);
}

// 열거형 — PascalCase (enum 사용 시)
// 실무에서는 as const 객체를 더 많이 씀 (enum처럼 별도 코드를 만들지 않는 평범한 객체)
const Direction = {
  Up: "UP",
  Down: "DOWN",
  Left: "LEFT",
  Right: "RIGHT",
} as const;
type Direction = typeof Direction[keyof typeof Direction];

// 브랜드 타입 — 기본 타입 이름 + Id/Brand suffix
type UserId = number & { readonly __brand: "UserId" };
type ProductId = string & { readonly __brand: "ProductId" };

// 피해야 할 네이밍
// interface IUser {}        — I 접두어 불필요 (Java 스타일, TS에선 비관용적)
// type UserType = ...       — Type 접미어 불필요
// type TUser = ...          — T 접두어 불필요 (제네릭 매개변수와 혼동)
